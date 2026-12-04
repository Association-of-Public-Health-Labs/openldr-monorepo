"use client";

import { useCallback, useState } from "react";
import { tutorialSeen, withTutorialSeen, type Tutorial } from "./tutorial";

/** The part of Clerk's `UserResource` this needs (structural: the package does not depend on Clerk). */
export interface TutorialUser {
  unsafeMetadata?: unknown;
  update(params: { unsafeMetadata: Record<string, unknown> }): Promise<unknown>;
}

/**
 * Whether the signed-in user still has to be shown the dashboard's tutorial (`undefined` until the user is
 * known), and a function that records it in their Clerk profile, so it opens by itself only once per user.
 */
export function useTutorialSeen(user: TutorialUser | null | undefined, tutorial: Tutorial) {
  // Kept locally too: the profile update takes a moment, and must not let the dialog open twice.
  const [shownHere, setShownHere] = useState(false);
  const seen = !user ? undefined : shownHere || tutorialSeen(user.unsafeMetadata, tutorial);

  const markSeen = useCallback(() => {
    setShownHere(true);
    if (!user || tutorialSeen(user.unsafeMetadata, tutorial)) return;
    user.update({ unsafeMetadata: withTutorialSeen(user.unsafeMetadata, tutorial) }).catch((error) => {
      // It opens again on the next visit; nothing else is affected.
      console.warn("Could not save the tutorial as seen in the user profile", error);
    });
  }, [user, tutorial]);

  return { seen, markSeen };
}
