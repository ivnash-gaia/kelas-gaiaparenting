import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// /kelas-newborn-care-advance-online: guards the price block (strike-through, badge, 4-session bundle).

const source = readFileSync(new URL("./event-newborn-care.ts", import.meta.url), "utf8")
  .replace(/^import .*;\n/gm, "")
  .replace("export const NEWBORN_CARE_EVENT: EventData =", "const event =");
const event = runInNewContext(`${source}\nevent;`, { newbornHero: "/x.jpg" });
const idr = (s) => Number(String(s).replace(/[^\d]/g, ""));

describe("price", () => {
  test("strike-through price is higher than the current price", () => {
    expect(idr(event.priceWas)).toBeGreaterThan(idr(event.priceNow));
  });

  test("percent badge matches the prices", () => {
    const pct = Number(event.priceBadge.match(/(\d+)\s*%/)?.[1]);
    const expected = Math.round((1 - idr(event.priceNow) / idr(event.priceWas)) * 100);
    expect(pct).toBe(expected);
  });

  test("the 4-session bundle in the note and the FAQ equals the current price", () => {
    expect(event.priceNote).toContain(event.priceNow);
    const faq = event.faq.map((f) => f.a).join(" ");
    expect(faq).toContain(event.priceNow);
  });
});
