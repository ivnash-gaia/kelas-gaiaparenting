import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// /kelas-mpasi-online runs every month: the run details (dates, session order, doctors, month in the
// FAQ, poster) change, the structure does not. These tests check that the data is consistent with
// itself, so they keep passing for the next run, and fail when an edit introduces a mistake (price
// swapped, wrong weekday, FAQ still naming last month, curriculum out of step with the schedule).

const source = readFileSync(new URL("./event-mpasi.ts", import.meta.url), "utf8")
  .replace(/^import .*;\n/gm, "")
  .replace("export const MPASI_EVENT: EventData =", "const event =");
const mpasiPoster = { url: "/og/mpasi-poster.jpg", absoluteUrl: "https://x/og/c.jpg" };
const event = runInNewContext(`${source}\nevent;`, { mpasiPoster });

const idr = (s) => Number(String(s).replace(/[^\d]/g, ""));
const DAYS = { minggu: 0, senin: 1, selasa: 2, rabu: 3, kamis: 4, jumat: 5, sabtu: 6 };
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, mei: 4, jun: 5, jul: 6, agu: 7, agt: 7, sep: 8, okt: 9, nov: 10, des: 11 };
const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

/** "Senin, 14 Des 2026 (Sesi 1)" -> { weekday: 1, day: 14, month: 11, year: 2026, date } */
function parseRow(d) {
  const m = d.match(/^([A-Za-z]+),\s*(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (!m) throw new Error(`Cannot read schedule date: ${d}`);
  const weekday = DAYS[m[1].toLowerCase()];
  const month = MONTHS[m[3].slice(0, 3).toLowerCase()];
  if (weekday === undefined || month === undefined) throw new Error(`Unknown day or month in: ${d}`);
  const year = Number(m[4]);
  return { weekday, day: Number(m[2]), month, year, date: new Date(Date.UTC(year, month, Number(m[2]))) };
}

describe("price", () => {
  test("strike-through price is higher than the current price (the brief once had them swapped)", () => {
    expect(idr(event.priceWas)).toBeGreaterThan(idr(event.priceNow));
  });

  test("discount badge matches the prices (Rp amount or percent)", () => {
    const now = idr(event.priceNow);
    const was = idr(event.priceWas);
    const badge = event.priceBadge;
    if (badge.includes("Rp")) expect(idr(badge)).toBe(was - now);
    else if (badge.includes("%")) expect(Math.abs(idr(badge) - ((was - now) / was) * 100)).toBeLessThan(1);
    else throw new Error(`Badge is neither an Rp amount nor a percent: ${badge}`);
  });

  test("the FAQ quotes the same class price as the price block", () => {
    const faq = event.faq.find((f) => /e-course/i.test(f.q));
    expect(faq.a).toContain(event.priceNow);
  });
});

describe("links", () => {
  test("registration goes to an orderonline.id form", () => {
    const order = new URL(event.ctaPrimary.href);
    expect(order.host).toBe("gaia.orderonline.id");
    expect(order.searchParams.get("form")).toBeTruthy();
  });

  test("WhatsApp button opens Gaia's number with a prefilled question about this class", () => {
    const wa = new URL(event.ctaSecondary.href);
    expect(wa.host).toBe("wa.me");
    expect(wa.pathname).toBe("/6281219596828");
    expect(wa.searchParams.get("text")).toContain("MPASI");
  });
});

describe("schedule", () => {
  const rows = event.schedule.map((s) => ({ ...s, ...parseRow(s.d) }));

  test("one row per session, each with a time and a valid status", () => {
    expect(rows.length).toBe(7);
    for (const r of rows) {
      expect(r.t).toMatch(/\d{1,2}[.:]\d{2}/);
      expect(["open", "few", "full"]).toContain(r.status);
    }
  });

  test("the weekday name matches the date (catches typos when dates are edited)", () => {
    for (const r of rows) expect(r.date.getUTCDay()).toBe(r.weekday);
  });

  test("sessions are in date order and numbered 1..7 in the same order as the curriculum", () => {
    const times = rows.map((r) => r.date.getTime());
    expect(times).toEqual([...times].sort((a, b) => a - b));
    expect(event.curriculum.map((c) => c.ses)).toEqual(rows.map((_, i) => `Sesi ${i + 1}`));
    for (const [i, r] of rows.entries()) expect(r.d).toContain(`(Sesi ${i + 1})`);
  });

  test('the hero "Jadwal terdekat" starts with the first session day and names the month of the run', () => {
    const fact = event.heroFacts.find((f) => f.k === "Jadwal terdekat").v;
    expect(fact.startsWith(String(rows[0].day))).toBe(true);
    expect(fact).toContain(`${MONTH_NAMES[rows[0].month]} ${rows[0].year}`);
  });

  test('the "±N jam" in the Durasi fact adds up from the session times', () => {
    const durasi = event.heroFacts.find((f) => f.k === "Durasi").v;
    const stated = durasi.match(/±\s*(\d+(?:[.,]\d+)?)\s*jam/);
    if (!stated) return;
    const hours = rows.reduce((sum, s) => {
      const m = s.t.match(/(\d{1,2})[.:](\d{2})\s*[–-]\s*(\d{1,2})[.:](\d{2})/);
      if (!m) throw new Error(`Cannot read the time range: ${s.t}`);
      return sum + (Number(m[3]) * 60 + Number(m[4]) - (Number(m[1]) * 60 + Number(m[2]))) / 60;
    }, 0);
    expect(Math.abs(hours - Number(stated[1].replace(",", ".")))).toBeLessThanOrEqual(0.5);
  });

  test("no FAQ answer names a month other than the month of this run (it said Juni in November)", () => {
    const run = `${MONTH_NAMES[rows[0].month]} ${rows[0].year}`;
    const named = event.faq.flatMap((f) => [...f.a.matchAll(new RegExp(`(${MONTH_NAMES.join("|")}) \\d{4}`, "g"))].map((m) => m[0]));
    expect(named.length).toBeGreaterThan(0);
    for (const n of named) expect(n).toBe(run);
  });
});

describe("content structure", () => {
  test("every curriculum session names one of the listed experts and has topics", () => {
    for (const c of event.curriculum) {
      expect(c.items.length).toBeGreaterThan(0);
      expect(event.instructor.some((i) => c.title.includes(i.name))).toBe(true);
    }
  });

  test("every listed expert teaches at least one session", () => {
    for (const i of event.instructor) expect(event.curriculum.some((c) => c.title.includes(i.name))).toBe(true);
  });

  test('the "learn" cards follow the session order (alat makan before alergi, as in the brief)', () => {
    const idx = (re) => event.learn.findIndex((l) => re.test(l.h));
    expect(idx(/alat makan/i)).toBeLessThan(idx(/alergi/i));
    expect(idx(/panduan mpasi/i)).toBe(0);
    expect(idx(/koreksi tekstur/i)).toBe(event.learn.length - 1);
  });

  test("testimonials are complete and have no placeholders", () => {
    for (const t of event.testimonials) {
      expect(t.name && t.quote).toBeTruthy();
      expect(t.name).not.toMatch(/\[|placeholder/i);
    }
  });

  test("no em-dash drama in the learner-facing copy", () => {
    expect(JSON.stringify(event)).not.toContain("—");
  });

  test("the trust line spells rekaman right", () => {
    expect(event.heroTrust).toContain("rekaman");
    expect(JSON.stringify(event)).not.toContain("remanan");
  });
});

describe("Meta Pixel name", () => {
  test("is pinned to the headline the page launched with, so Ads reporting keeps one event", () => {
    expect(event.pixelName).toBe("Siap memulai MPASI tanpa bingung?");
  });
});

describe("poster and directory card", () => {
  test("poster, card and link-preview files exist, and the page uses the poster", () => {
    expect(event.heroImage).toBe("/og/mpasi-poster.jpg");
    expect(existsSync(new URL("../../public/og/mpasi-poster.jpg", import.meta.url))).toBe(true);
    const posterSrc = readFileSync(new URL("./mpasi-poster.ts", import.meta.url), "utf8");
    const card = posterSrc.match(/cardUrl:\s*"\/og\/([^"]+)"/)[1];
    expect(existsSync(new URL(`../../public/og/${card}`, import.meta.url))).toBe(true);
    const abs = posterSrc.match(/absoluteUrl:\s*"https:\/\/kelas\.gaiaparenting\.com\/og\/([^"]+)"/)[1];
    expect(existsSync(new URL(`../../public/og/${abs}`, import.meta.url))).toBe(true);
  });

  test("the homepage card reads price and dates from this data, not its own copy", () => {
    const home = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");
    expect(home).toContain("price: MPASI_EVENT.priceNow");
    expect(home).toContain('MPASI_EVENT.heroFacts.find((f) => f.k === "Jadwal terdekat")');
    expect(home).toContain("image: mpasiPoster.cardUrl");
  });

  test("the meta description carries no date or price (they change every run)", () => {
    const route = readFileSync(new URL("../routes/kelas-mpasi-online.tsx", import.meta.url), "utf8");
    expect(route).not.toMatch(/20\d\d|Rp\s?\d/);
  });
});
