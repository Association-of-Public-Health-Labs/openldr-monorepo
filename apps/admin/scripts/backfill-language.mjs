#!/usr/bin/env node
/**
 * Writes publicMetadata.language = "pt" to every Clerk user that has no language yet.
 *
 * Optional: the dashboards already treat a missing language as Portuguese, so this only makes the
 * value explicit (e.g. for reports on the Clerk dashboard). Dry run by default.
 *
 *   CLERK_SECRET_KEY=sk_live_... node apps/admin/scripts/backfill-language.mjs          # dry run
 *   CLERK_SECRET_KEY=sk_live_... node apps/admin/scripts/backfill-language.mjs --apply  # write
 */
const KEY = process.env.CLERK_SECRET_KEY;
const APPLY = process.argv.includes("--apply");
const API = "https://api.clerk.com/v1";
const PAGE = 500;

if (!KEY) {
  console.error("Set CLERK_SECRET_KEY.");
  process.exit(1);
}

async function clerk(path, init = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", ...init.headers },
  });
  if (!res.ok) throw new Error(`${init.method ?? "GET"} ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

const users = [];
for (let offset = 0; ; offset += PAGE) {
  const page = await clerk(`/users?limit=${PAGE}&offset=${offset}&order_by=created_at`);
  users.push(...page);
  if (page.length < PAGE) break;
}

const missing = users.filter((u) => u.public_metadata?.language !== "pt" && u.public_metadata?.language !== "en");
console.log(`${users.length} users, ${missing.length} without a language.`);

for (const u of missing) {
  const email = u.email_addresses?.find((e) => e.id === u.primary_email_address_id)?.email_address ?? u.id;
  if (!APPLY) {
    console.log(`  would set pt: ${email}`);
    continue;
  }
  // PATCH .../metadata deep-merges, so the access keys already there are kept.
  await clerk(`/users/${u.id}/metadata`, { method: "PATCH", body: JSON.stringify({ public_metadata: { language: "pt" } }) });
  console.log(`  set pt: ${email}`);
}

if (!APPLY && missing.length) console.log("Dry run. Re-run with --apply to write.");
