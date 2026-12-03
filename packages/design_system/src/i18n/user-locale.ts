"use client";

import { useCallback, useEffect } from "react";
import { LANGUAGE_KEY, userLocale, type Locale, type LocaleMetadataSource } from "./locale";
import { localeStore } from "./store";

/** The part of Clerk's `UserResource` this needs (kept structural: the package does not depend on Clerk). */
export interface LocaleUser extends LocaleMetadataSource {
  update(params: { unsafeMetadata: Record<string, unknown> }): Promise<unknown>;
}

/** The new unsafeMetadata with the language set, other keys kept. */
export function withLanguage(unsafeMetadata: unknown, locale: Locale): Record<string, unknown> {
  const base = unsafeMetadata && typeof unsafeMetadata === "object" ? (unsafeMetadata as Record<string, unknown>) : {};
  return { ...base, [LANGUAGE_KEY]: locale };
}

/**
 * Makes the dashboard follow the signed-in user's language (Clerk profile; Portuguese when unset)
 * and returns the setter for the settings drawer, which saves the choice to the profile.
 */
export function useSyncUserLocale(user: LocaleUser | null | undefined) {
  const account = user ? userLocale(user) : null;

  useEffect(() => {
    if (account) localeStore.set(account);
  }, [account]);

  return useCallback(
    (locale: Locale) => {
      localeStore.set(locale);
      if (!user) return;
      user.update({ unsafeMetadata: withLanguage(user.unsafeMetadata, locale) }).catch((error) => {
        // The choice still applies in this browser (cookie); the profile is retried on the next change.
        console.warn("Could not save the language to the user profile", error);
      });
    },
    [user],
  );
}
