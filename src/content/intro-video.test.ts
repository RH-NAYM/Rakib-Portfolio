import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { introVideo } from "@/content/site";

const file = (url: string) => `public${url}`;

describe("intro video", () => {
  it("ships every file the player points at", () => {
    for (const url of [introVideo.src, introVideo.poster]) {
      expect(existsSync(file(url)), url).toBe(true);
    }
  });

  it("lists chapters in order, all inside the video", () => {
    const [, min, sec] = introVideo.length.match(/(\d+) min (\d+) s/)!;
    const duration = Number(min) * 60 + Number(sec);
    let previous = -1;
    for (const { at, label } of introVideo.chapters) {
      expect(at, label).toBeGreaterThan(previous);
      expect(at, label).toBeLessThan(duration);
      previous = at;
    }
  });
});
