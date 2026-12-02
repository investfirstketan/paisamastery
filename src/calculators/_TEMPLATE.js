/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TEMPLATE FOR A NEW CALCULATOR  (this file itself is ignored by the site)
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Copy this file into the right category folder, e.g.
 *       src/calculators/wealth/goal-sip.js
 *     Folders: wealth, loan, tax, retirement, savings, insurance, property, business, couple
 *  2. Change id (must be unique, lowercase-with-dashes; it becomes the page link #goal-sip),
 *     name, desc, cat (= folder name), icon, color, inputs, calc and about.
 *  3. Save. The calculator appears automatically everywhere on the site.
 *
 *  icon  : a key from src/lib/icons.js  (e.g. "trend", "target", "home", "card", "piggy", "shield", "couple")
 *  color : green | blue | purple | red | cyan | orange | indigo | coral | pink
 *  tag   : "popular" | "new"  (optional badge)
 *
 *  INPUTS (from src/lib/calc-kit.js)
 *    N(key, label, unit, min, max, step, default)  → slider with number box
 *        unit: MONEY (₹) | PCT (%) | YR (yrs) | MO (mo) | ""
 *    S(key, label, [["value","Label"], ...], defaultValue) → toggle buttons or dropdown
 *    T2("n1","n2","Your names","You","Partner")    → two name boxes (couple calculators)
 *    H("Section heading")                          → groups the inputs below it
 *
 *  RESULT  calc(v) receives the current values (v.key) and returns:
 *    hl:      [label, value, small text]            → big green box (value: number → ₹ format, or text)
 *    rows:    [[label, value, "g" | "r" | "b"]]     → result table (g = green, r = red, b = blue)
 *    verdict: { tone: "good" | "warn" | "bad", text }  (optional tip box)
 *    donut:   [[label, value, COL.green], ...]      (optional breakdown chart)
 *    bars:    growth(years, investedAtYear, valueAtYear)  or a custom { title, names, colors, data }
 *    error:   "message"                              → show this instead of results
 */
import { N, MONEY, PCT, YR, COL, sipFV, short, growth } from "@/lib/calc-kit.js";

export default {
  id: "goal-sip",
  name: "Goal SIP Calculator",
  desc: "Find the monthly SIP you need to reach a goal",
  cat: "wealth",
  icon: "target",
  color: "green",
  tag: "new",
  order: 1000,

  inputs: [
    N("goal", "Goal amount", MONEY, 100000, 100000000, 50000, 2500000),
    N("y", "Years to goal", YR, 1, 40, 1, 10),
    N("r", "Expected return (p.a.)", PCT, 1, 30, 0.5, 12),
  ],

  calc: (v) => {
    const sip = v.goal / sipFV(1, v.r, v.y * 12);
    const invested = sip * v.y * 12;
    return {
      hl: ["Monthly SIP needed", sip, `to reach ${short(v.goal)} in ${v.y} years`],
      rows: [
        ["Goal amount", v.goal],
        ["Total you'll invest", invested],
        ["Returns earned", v.goal - invested, "g"],
      ],
      donut: [
        ["Invested", invested, COL.slate],
        ["Returns", v.goal - invested, COL.green],
      ],
      bars: growth(
        v.y,
        (y) => sip * 12 * y,
        (y) => sipFV(sip, v.r, 12 * y),
      ),
    };
  },

  about:
    "SIP needed = Goal ÷ [((1 + r)ⁿ − 1) / r × (1 + r)], where r is the monthly return and n the number of months.",
};
