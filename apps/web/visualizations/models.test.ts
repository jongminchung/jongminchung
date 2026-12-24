import { describe, it, expect } from "vite-plus/test";
import { kinds, model } from "./models";
describe("simulation timeline", () => {
  for (const kind of kinds)
    it(kind + " can seek backwards deterministically", () => {
      for (const locale of ["ko", "en"] as const) {
        const m = model(kind, locale, "A|B|C");
        const initial = m.frame(0, m.initial);
        for (const x of [m.min, m.max, m.initial]) {
          for (let i = 0; i <= m.end; i++) {
            const frame = m.frame(i, x);
            expect(frame.labels.length).toBe(frame.values.length);
            expect(
              frame.values.every((v) => Number.isFinite(v) && v >= 0 && v <= frame.limit),
            ).toBe(true);
          }
        }
        expect(m.frame(0, m.initial)).toEqual(initial);
      }
    });
  it("tracks queue saturation, repeated rows and cache misses", () => {
    expect(model("queue", "ko").frame(5, 10).values).toEqual([40, 10]);
    expect(model("queue", "en", "", 20, 5, 12).frame(5, 10).values).toEqual([50, 0]);
    expect(model("calculator", "ko").frame(5, 4).values).toEqual([14, 0, 0]);
    expect(model("pagination", "en").frame(2, 2).values).toEqual([2, 0]);
    expect(model("cache", "ko").frame(7, 3).values).toEqual([7, 3, 2]);
  });
});
