"use client";

import { createContext, useContext } from "react";

/** Opens the dashboard's tutorial video; set by `DashboardShell` when it has a tutorial. */
export const TutorialContext = createContext<(() => void) | undefined>(undefined);

export function useOpenTutorial(): (() => void) | undefined {
  return useContext(TutorialContext);
}
