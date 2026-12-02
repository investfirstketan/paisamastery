/**
 * Term Insurance Calculator
 * Calculate ideal term cover
 */
import { N, MONEY, YR, COL, mx, short } from "@/lib/calc-kit.js";

export default {
  id: "term-insurance",
  name: "Term Insurance Calculator",
  desc: "Calculate ideal term cover",
  cat: "insurance",
  icon: "shield",
  color: "cyan",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 390, // position in the "All calculators" list

  inputs: [
    N("inc", "Annual income", MONEY, 100000, 50000000, 50000, 1200000),
    N("age", "Your age", YR, 18, 65, 1, 30),
    N("liab", "Outstanding loans", MONEY, 0, 50000000, 50000, 2000000),
    N("sav", "Existing savings & investments", MONEY, 0, 50000000, 50000, 500000),
    N("have", "Existing term cover", MONEY, 0, 100000000, 100000, 0),
  ],

  calc: (v) => {
    const mult = v.age < 35 ? 20 : v.age < 45 ? 15 : v.age < 55 ? 10 : 5,
      base = v.inc * mult,
      need = mx(0, base + v.liab - v.sav),
      gap = mx(0, need - v.have),
      rec = Math.ceil(gap / 2500000) * 2500000;
    return {
      hl: ["Recommended term cover", short(rec), `${mult}× income + loans − savings`],
      rows: [
        ["Income multiple for age " + v.age, mult + "×"],
        ["Income replacement", base],
        ["Add: loans", v.liab],
        ["Less: savings", -v.sav, "g"],
        ["Less: existing cover", -v.have, "g"],
        ["Cover till age", mx(60, v.age + 25) + " (or retirement)"],
      ],
      donut: [
        ["Income replacement", base, COL.cyan],
        ["Loans", v.liab, COL.red],
      ],
    };
  },

  about:
    "A common thumb rule scaled by age (20× income under 35, falling to 5× after 55), plus debts, minus existing assets. Rounded up to the nearest ₹25 lakh, as policies are sold in these steps.",
};
