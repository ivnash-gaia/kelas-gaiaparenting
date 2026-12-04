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

const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const parse = (d) => {
  const m = d.match(/^(\w+), (\d+) (\w+) (\d{4})$/);
  return { hari: m[1], day: Number(m[2]), mon: BULAN.indexOf(m[3]), bulan: m[3], year: Number(m[4]) };
};

describe("schedule", () => {
  test("every row's weekday and month label match its date", () => {
    for (const s of event.schedule) {
      const { hari, day, mon, bulan, year } = parse(s.d);
      expect(mon).toBeGreaterThanOrEqual(0);
      expect(HARI[new Date(year, mon, day).getDay()]).toBe(hari);
      expect(s.month).toBe(`${bulan} ${year}`);
    }
  });

  test("rows are in date order", () => {
    const times = event.schedule.map((s) => {
      const { day, mon, year } = parse(s.d);
      return new Date(year, mon, day).getTime();
    });
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });

  test("unconfirmed venues use the (menunggu konfirmasi) suffix and the venue text explains it", () => {
    const tbc = event.schedule.filter((s) => /konfirmasi/i.test(s.loc));
    expect(tbc.length).toBeGreaterThan(0);
    for (const s of tbc) expect(s.loc).toMatch(/\S \(menunggu konfirmasi\)$/);
    expect(event.venue).toContain("menunggu konfirmasi");
  });

  test("there is at least one Surabaya row, so the Surabaya page is never empty", () => {
    expect(event.schedule.some((s) => /surabaya|sidoarjo/i.test(s.loc))).toBe(true);
  });

  test("hero, homepage card and meta descriptions show the run range from the schedule", () => {
    const first = event.schedule[0].month;
    const last = event.schedule[event.schedule.length - 1].month;
    const range = `${first}–${last}`;
    expect(event.heroFacts.find((f) => f.k === "Jadwal terdekat").v).toBe(range);
    expect(read("../routes/kelas-newborn-care-offline.tsx")).toContain(range);
    expect(read("../routes/index.tsx")).toContain(`v: "${range}"`);
  });

  test("the discount code in the note carries the same percent as the badge", () => {
    expect(event.priceNote).toContain(`DISKON${percent}GAIA`);
    expect(source).not.toContain("DISKON45GAIA");
  });
});
