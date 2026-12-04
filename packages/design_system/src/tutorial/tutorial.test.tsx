import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { tutorialSeen, tutorialSrc, withTutorialSeen, type Tutorial } from "./tutorial";
import { TutorialContext } from "./tutorial-context";
import { SettingsPanel } from "../layout/SettingsPanel";
import { DEFAULT_LAYOUT_SETTINGS } from "../layout/layoutSettings";

const VL: Tutorial = { dashboard: "vl", version: 1, duration: "6 min" };

describe("tutorialSeen", () => {
  it("is false for users who were never shown it (existing users)", () => {
    expect(tutorialSeen(undefined, VL)).toBe(false);
    expect(tutorialSeen({ language: "en" }, VL)).toBe(false);
    expect(tutorialSeen({ tutorials: { tb: 1 } }, VL)).toBe(false);
  });

  it("is true once this version (or a later one) was shown", () => {
    expect(tutorialSeen({ tutorials: { vl: 1 } }, VL)).toBe(true);
    expect(tutorialSeen({ tutorials: { vl: 2 } }, VL)).toBe(true);
    expect(tutorialSeen({ tutorials: { vl: 1 } }, { ...VL, version: 2 })).toBe(false);
  });
});

describe("withTutorialSeen", () => {
  it("records the dashboard and keeps the other keys", () => {
    expect(withTutorialSeen({ language: "en", tutorials: { tb: 1 } }, VL)).toEqual({ language: "en", tutorials: { tb: 1, vl: 1 } });
    expect(withTutorialSeen(null, VL)).toEqual({ tutorials: { vl: 1 } });
  });
});

describe("tutorialSrc", () => {
  it("serves one file per language, versioned against stale caches", () => {
    expect(tutorialSrc(VL, "pt")).toBe("/tutorial/vl-pt.mp4?v=1");
    expect(tutorialSrc(VL, "en")).toBe("/tutorial/vl-en.mp4?v=1");
  });
});

describe("settings drawer", () => {
  const panel = () => <SettingsPanel settings={DEFAULT_LAYOUT_SETTINGS} onChange={() => {}} onClose={() => {}} />;

  it("offers the tutorial when the dashboard has one", () => {
    const html = renderToStaticMarkup(<TutorialContext.Provider value={vi.fn()}>{panel()}</TutorialContext.Provider>);
    expect(html).toContain("Ver o vídeo tutorial");
  });

  it("has no tutorial entry without one", () => {
    expect(renderToStaticMarkup(panel())).not.toContain("Ver o vídeo tutorial");
  });
});
