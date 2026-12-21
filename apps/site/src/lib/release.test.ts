import { describe, expect, it } from "vitest";
import { classifyAsset, parseReleaseBody } from "./release";
import { normalizeRoute } from "./router";

describe("classifyAsset", () => {
  it("classifies Windows, macOS (arm64/x64), and Linux (.deb/.AppImage) assets", () => {
    expect(classifyAsset("Hayzen-2.0.0-alpha.11-win-x64.exe")).toMatchObject({
      platform: "windows",
      variant: "win-x64",
    });
    expect(classifyAsset("Hayzen-2.0.0-alpha.11-mac-arm64.dmg")).toMatchObject({
      platform: "mac",
      variant: "mac-arm64",
    });
    expect(classifyAsset("Hayzen-2.0.0-alpha.11-mac-x64.dmg")).toMatchObject({
      platform: "mac",
      variant: "mac-x64",
    });
    expect(classifyAsset("Hayzen-2.0.0-alpha.11-linux-amd64.deb")).toMatchObject({
      platform: "linux",
      variant: "linux-deb",
    });
    expect(classifyAsset("Hayzen-x86_64.AppImage")).toMatchObject({
      platform: "linux",
      variant: "linux-appimage",
    });
  });

  it("ignores updater metadata and macOS zip payloads", () => {
    expect(classifyAsset("latest-mac.yml")).toBeNull();
    expect(classifyAsset("Hayzen-2.0.0-alpha.11-mac-arm64.dmg.blockmap")).toBeNull();
    expect(classifyAsset("Hayzen-2.0.0-alpha.11-mac-arm64.zip")).toBeNull();
  });
});

describe("parseReleaseBody", () => {
  it("categorizes conventional commits and extracts safe PR links", () => {
    const body = [
      "## What's Changed",
      "* feat(companion): offline-first iPad cache by @omaribrahim6 in https://github.com/omaribrahim6/hayzen/pull/42",
      "* perf: cut idle sync RAM to 0 MB by @omaribrahim6 in https://github.com/omaribrahim6/hayzen/pull/43",
      "* fix(ui): contrast fixes across workspace by @omaribrahim6",
      "* chore(release): bump version to 2.0.0-alpha.11",
      "**Full Changelog**: https://github.com/omaribrahim6/hayzen/compare/v1...v2",
    ].join("\n");

    const parsed = parseReleaseBody(body);
    expect(parsed).toEqual([
      {
        category: "new",
        scope: "companion",
        text: "Offline-first iPad cache",
        prNumber: "42",
        prUrl: "https://github.com/omaribrahim6/hayzen/pull/42",
      },
      {
        category: "faster",
        scope: null,
        text: "Cut idle sync RAM to 0 MB",
        prNumber: "43",
        prUrl: "https://github.com/omaribrahim6/hayzen/pull/43",
      },
      {
        category: "fixed",
        scope: "ui",
        text: "Contrast fixes across workspace",
        prNumber: null,
        prUrl: null,
      },
      {
        category: "other",
        scope: "release",
        text: "Bump version to 2.0.0-alpha.11",
        prNumber: null,
        prUrl: null,
      },
    ]);
  });
});

describe("normalizeRoute", () => {
  it("maps canonical routes, trailing slashes, aliases, and unknown paths safely", () => {
    expect(normalizeRoute("/")).toBe("/");
    expect(normalizeRoute("/downloads/")).toBe("/downloads");
    expect(normalizeRoute("/release-notes/")).toBe("/changelog");
    expect(normalizeRoute("/ai")).toBe("/mcp");
    expect(normalizeRoute("/themes")).toBe("/themes");
    expect(normalizeRoute("/press/")).toBe("/press");
    expect(normalizeRoute("/feedback")).toBe("/feedback");
    expect(normalizeRoute("/contact/")).toBe("/feedback");
    expect(normalizeRoute("/does-not-exist")).toBe("/");
  });
});
