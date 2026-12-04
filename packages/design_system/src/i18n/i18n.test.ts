import { describe, expect, it, vi } from "vitest";
import { parseLocale, tr, userLocale } from "./locale";
import { LOCALE_KEY, createLocaleStore } from "./store";
import { withLanguage } from "./user-locale";
import { formatLongDate } from "./format";

describe("parseLocale", () => {
  it("defaults to Portuguese", () => {
    expect(parseLocale(null)).toBe("pt");
    expect(parseLocale("fr")).toBe("pt");
    expect(parseLocale("en")).toBe("en");
  });
});

describe("tr", () => {
  it("picks the pair for the locale", () => {
    expect(tr("pt", "Testes", "Tests")).toBe("Testes");
    expect(tr("en", "Testes", "Tests")).toBe("Tests");
    expect(tr("en", { pt: "Sim", en: "Yes" })).toBe("Yes");
    expect(tr("en", "Só pt")).toBe("Só pt");
  });
});

describe("userLocale", () => {
  it("is Portuguese for users without a language (existing users)", () => {
    expect(userLocale({ publicMetadata: { role: "global" }, unsafeMetadata: {} })).toBe("pt");
    expect(userLocale(null)).toBe("pt");
  });

  it("uses the admin default, then the user's own choice", () => {
    expect(userLocale({ publicMetadata: { language: "en" } })).toBe("en");
    expect(userLocale({ publicMetadata: { language: "en" }, unsafeMetadata: { language: "pt" } })).toBe("pt");
  });
});

describe("createLocaleStore", () => {
  it("reads and writes the storage and notifies", () => {
    const data: Record<string, string> = { [LOCALE_KEY]: "en" };
    const store = createLocaleStore(() => ({ getItem: (k) => data[k] ?? null, setItem: (k, v) => void (data[k] = v) }));
    expect(store.get()).toBe("en");
    const listener = vi.fn();
    store.subscribe(listener);
    store.set("pt");
    expect(data[LOCALE_KEY]).toBe("pt");
    expect(listener).toHaveBeenCalledTimes(1);
    store.set("pt");
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("is Portuguese without storage", () => {
    expect(createLocaleStore(() => undefined).get()).toBe("pt");
  });
});

describe("withLanguage", () => {
  it("keeps the other unsafeMetadata keys", () => {
    expect(withLanguage({ a: 1 }, "en")).toEqual({ a: 1, language: "en" });
    expect(withLanguage(undefined, "pt")).toEqual({ language: "pt" });
  });
});

describe("formatLongDate", () => {
  it("formats in each language", () => {
    const d = new Date(2026, 2, 5);
    expect(formatLongDate(d, "pt")).toBe("5 de março de 2026");
    expect(formatLongDate(d, "en")).toBe("5 March 2026");
  });
});
