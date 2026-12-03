import { parseAccess, type UserAccess } from "@repo/design_system/lib/access";
import { DASHBOARDS, type DashboardId } from "@repo/design_system/dashboards";
import { DEFAULT_LOCALE, LANGUAGE_KEY, isLocale, parseLocale, type Locale } from "@repo/design_system/i18n/locale";

export type UserStatus = "active" | "invited" | "blocked";

export interface UserRow {
  kind: "user" | "invitation";
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  access: UserAccess;
  /** Default language the admin set (publicMetadata.language); Portuguese when unset. */
  language: Locale;
  status: UserStatus;
  lastActiveAt: number | null;
}

/** The parts of Clerk's User / Invitation that this module reads (keeps these helpers testable without the SDK). */
export interface ClerkUserLike {
  id: string;
  firstName: string | null;
  lastName: string | null;
  banned: boolean;
  lastActiveAt: number | null;
  primaryEmailAddressId: string | null;
  emailAddresses: { id: string; emailAddress: string }[];
  publicMetadata: unknown;
}
export interface ClerkInvitationLike {
  id: string;
  emailAddress: string;
  publicMetadata: Record<string, unknown> | null;
}

/** The admin-set language in Clerk publicMetadata; Portuguese when unset (users created before languages existed). */
export function readLanguage(metadata: unknown): Locale {
  return parseLocale(metadata && typeof metadata === "object" ? (metadata as Record<string, unknown>)[LANGUAGE_KEY] : undefined);
}

const NO_ACCESS: UserAccess = { dashboards: [], patientData: false, admin: false };

export function primaryEmail(user: Pick<ClerkUserLike, "primaryEmailAddressId" | "emailAddresses">): string {
  const found = user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId) ?? user.emailAddresses[0];
  return found?.emailAddress ?? "";
}

export function isActiveAdmin(user: Pick<ClerkUserLike, "banned" | "publicMetadata">): boolean {
  return !user.banned && parseAccess(user.publicMetadata)?.admin === true;
}

/** Blocked admins cannot sign in, so they do not count. */
export function countActiveAdmins(users: Pick<ClerkUserLike, "banned" | "publicMetadata">[]): number {
  return users.filter(isActiveAdmin).length;
}

export interface InvitedName {
  firstName: string;
  lastName: string;
}

export function readInvitedName(metadata: Record<string, unknown> | null): InvitedName {
  const raw = metadata?.invitedName as Record<string, unknown> | undefined;
  return {
    firstName: typeof raw?.firstName === "string" ? raw.firstName : "",
    lastName: typeof raw?.lastName === "string" ? raw.lastName : "",
  };
}

function userRow(u: ClerkUserLike): UserRow {
  return {
    kind: "user",
    id: u.id,
    firstName: u.firstName ?? "",
    lastName: u.lastName ?? "",
    email: primaryEmail(u),
    access: parseAccess(u.publicMetadata) ?? NO_ACCESS,
    language: readLanguage(u.publicMetadata),
    status: u.banned ? "blocked" : "active",
    lastActiveAt: u.lastActiveAt,
  };
}

function invitationRow(i: ClerkInvitationLike): UserRow {
  return {
    kind: "invitation",
    id: i.id,
    ...readInvitedName(i.publicMetadata),
    email: i.emailAddress,
    access: parseAccess(i.publicMetadata) ?? NO_ACCESS,
    language: readLanguage(i.publicMetadata),
    status: "invited",
    lastActiveAt: null,
  };
}

const collator = new Intl.Collator("pt", { sensitivity: "base" });

export function mergeRows(users: ClerkUserLike[], invitations: ClerkInvitationLike[]): UserRow[] {
  return [...users.map(userRow), ...invitations.map(invitationRow)].sort(
    (a, b) => collator.compare(a.lastName, b.lastName) || collator.compare(a.firstName, b.firstName),
  );
}

export interface RowFilters {
  search?: string;
  status?: UserStatus;
  dashboard?: DashboardId;
  patientData?: boolean;
}

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function filterRows(rows: UserRow[], f: RowFilters): UserRow[] {
  const q = f.search ? fold(f.search.trim()) : "";
  return rows.filter((r) => {
    if (q && !fold(`${r.firstName} ${r.lastName} ${r.email}`).includes(q)) return false;
    if (f.status && r.status !== f.status) return false;
    if (f.dashboard && !r.access.dashboards.includes(f.dashboard)) return false;
    if (f.patientData !== undefined && r.access.patientData !== f.patientData) return false;
    return true;
  });
}

export interface GuardInput {
  actorId: string;
  targetId: string;
  /** Whether the target counts as an active admin today (an admin who is already blocked does not). */
  targetIsAdmin: boolean;
  /** Admin flag the target will have after the change. */
  nextAdmin: boolean;
  /** True when the change blocks the target. */
  blocking: boolean;
  /** Active (non-blocked) admins today, from a fresh list. */
  adminCount: number;
}

/** A Portuguese refusal message, or null when the change may go ahead. */
export function guardChange(i: GuardInput): string | null {
  const self = i.actorId === i.targetId;
  if (self && i.blocking) return "Não pode bloquear a sua própria conta.";
  if (self && i.targetIsAdmin && !i.nextAdmin) return "Não pode remover o seu próprio acesso de administrador.";
  if (i.targetIsAdmin && (i.blocking || !i.nextAdmin) && i.adminCount <= 1) {
    return "Não pode remover nem bloquear o último administrador activo.";
  }
  return null;
}

export type ActionResult = { ok: true; warning?: string } | { ok: false; message: string };

export const AUDIT_WARNING = "Alteração feita, mas o registo de auditoria falhou. Avise o responsável técnico.";

/** A successful action; carries the audit warning when the audit row could not be written. */
export function succeeded(audited: boolean): ActionResult {
  return audited ? { ok: true } : { ok: true, warning: AUDIT_WARNING };
}

export interface UserInput {
  firstName: string;
  lastName: string;
  email: string;
  access: UserAccess;
  /** The user's default language for the dashboards. */
  language: Locale;
}

const GRANTABLE: readonly string[] = DASHBOARDS.filter((d) => d.id !== "admin").map((d) => d.id);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INVALID = "Dados inválidos. Verifique o formulário e tente novamente.";

export interface IdentityFields {
  firstName: string;
  lastName: string;
  email: string;
}

/** Per-field Portuguese messages; empty when valid. Shared by the form and validateUserInput so both reject the same input. */
export function validateIdentity(v: IdentityFields): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!v.firstName.trim()) errors.firstName = "Indique o nome.";
  if (!v.lastName.trim()) errors.lastName = "Indique o apelido.";
  const mail = v.email.trim();
  if (!mail) errors.email = "Indique o e-mail.";
  else if (mail.length > 254 || !EMAIL.test(mail)) errors.email = "Indique um e-mail válido.";
  return errors;
}

/**
 * Server actions receive unchecked JSON, so TypeScript types prove nothing there.
 * Returns only a normalised copy built from validated fields.
 */
export function validateUserInput(raw: unknown): { ok: true; value: UserInput } | { ok: false; message: string } {
  const bad = { ok: false as const, message: INVALID };
  if (typeof raw !== "object" || raw === null) return bad;
  const { firstName, lastName, email, access, language } = raw as Record<string, unknown>;
  // Missing = Portuguese (the default); anything else that is not a known language is refused.
  if (language !== undefined && !isLocale(language)) return bad;
  if (typeof firstName !== "string" || typeof lastName !== "string" || typeof email !== "string") return bad;
  if (typeof access !== "object" || access === null || Array.isArray(access)) return bad;
  const { dashboards, patientData, admin } = access as Record<string, unknown>;
  if (typeof patientData !== "boolean" || typeof admin !== "boolean") return bad;
  if (!Array.isArray(dashboards) || !dashboards.every((d) => typeof d === "string" && GRANTABLE.includes(d))) return bad;
  const names = [firstName.trim(), lastName.trim()];
  if (names.some((n) => n.length > 100)) return bad;
  const problems = validateIdentity({ firstName, lastName, email });
  const first = problems.firstName ?? problems.lastName ?? problems.email;
  if (first) return { ok: false, message: first };
  const mail = email.trim();
  return {
    ok: true,
    value: {
      firstName: names[0],
      lastName: names[1],
      email: mail,
      access: { dashboards: [...new Set(dashboards as DashboardId[])], patientData, admin },
      language: (language as Locale | undefined) ?? DEFAULT_LOCALE,
    },
  };
}
