import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// The two offline Newborn Care pages (/kelas-newborn-care-offline and the Surabaya page) share one price,
// kept in event-newborn-care-offline.ts. The Surabaya data file inherits it, and the homepage cards and the
// meta descriptions must agree with it.

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const source = read("./event-newborn-care-offline.ts")
  .replace(/^import .*;\n/gm, "")
  .replace("export const NEWBORN_CARE_OFFLINE_EVENT: EventData =", "const event =");
const event = runInNewContext(`${source}\nevent;`, { heroImage: "/x.jpg", newbornOfflineHero: "/x.jpg" });
const idr = (s) => Number(String(s).replace(/[^\d]/g, ""));
const percent = Math.round((1 - idr(event.priceNow) / idr(event.priceWas)) * 100);

describe("price", () => {
  test("current price is Rp 600.000", () => {
    expect(idr(event.priceNow)).toBe(600000);
  });

  test("strike-through is higher than the price and the badge percent matches", () => {
    expect(idr(event.priceWas)).toBeGreaterThan(idr(event.priceNow));
    expect(Number(event.priceBadge.match(/(\d+)\s*%/)[1])).toBe(percent);
  });

  test("the meta descriptions of both offline pages quote the same percent", () => {
    for (const f of ["../routes/kelas-newborn-care-offline.tsx", "../routes/kelas-newborn-care-offline-surabaya.tsx"]) {
      expect(read(f)).toContain(`Hemat ${percent}%`);
    }
  });

  test("Surabaya inherits the price from this file (no price of its own)", () => {
    const surabaya = read("./event-newborn-care-surabaya.ts");
    expect(surabaya).toContain("...NEWBORN_CARE_OFFLINE_EVENT");
    expect(surabaya).not.toMatch(/priceNow|priceWas|priceBadge/);
  });

  test("homepage cards read the price from the data files", () => {
    const home = read("../routes/index.tsx");
    expect(home).toContain("NEWBORN_CARE_OFFLINE_EVENT.priceNow");
    expect(home).toContain("NEWBORN_CARE_SURABAYA_EVENT.priceNow");
  });

  test("no leftover Rp 550.000 or 45% on the offline pages, cards or data", () => {
    const files = [
      "./event-newborn-care-offline.ts",
      "./event-newborn-care-surabaya.ts",
      "../routes/kelas-newborn-care-offline.tsx",
      "../routes/kelas-newborn-care-offline-surabaya.tsx",
    ];
    for (const f of files) expect(read(f)).not.toMatch(/550\.000|Hemat 45%/);
    expect(read("../routes/index.tsx")).not.toContain("Rp 550.000");
  });
});
