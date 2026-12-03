import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// /kelas-newborn-care-advance-online: guards the price block.

const source = readFileSync(new URL("./event-newborn-care.ts", import.meta.url), "utf8")
  .replace(/^import .*;\n/gm, "")
  .replace("export const NEWBORN_CARE_EVENT: EventData =", "const event =");
const event = runInNewContext(`${source}\nevent;`, { newbornHero: "/x.jpg" });
const idr = (s) => Number(String(s).replace(/[^\d]/g, ""));

describe("price", () => {
  test("current price is Rp 600.000", () => {
    expect(idr(event.priceNow)).toBe(600000);
  });

  test("strike-through and badge come as a pair", () => {
    expect(Boolean(event.priceWas)).toBe(Boolean(event.priceBadge));
  });

  test("when a strike-through is shown it is higher than the price and the badge matches", () => {
    if (!event.priceWas) return;
    expect(idr(event.priceWas)).toBeGreaterThan(idr(event.priceNow));
    const pct = event.priceBadge.match(/(\d+)\s*%/)?.[1];
    if (pct) expect(Number(pct)).toBe(Math.round((1 - idr(event.priceNow) / idr(event.priceWas)) * 100));
  });

  test("no leftover Rp 175.000 or Rp 50.000 per-session price anywhere in the page text", () => {
    expect(source).not.toMatch(/175\.000|50\.000/);
  });

  test("any Rp amount the page mentions in the note or FAQ equals the current price", () => {
    const text = [event.priceNote, ...event.faq.map((f) => f.a)].join(" ");
    for (const m of text.matchAll(/Rp\s?[\d.]+/g)) expect(idr(m[0])).toBe(idr(event.priceNow));
  });

  test("homepage card reads the price from this file", () => {
    const home = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");
    expect(home).toContain("NEWBORN_CARE_EVENT.priceNow");
  });
});
