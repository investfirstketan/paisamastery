/**
 * SWP Calculator
 * Systematic withdrawal plan calculator
 */
import { N, MONEY, PCT, YR, COL, mx, mn, short, emiOf } from "@/lib/calc-kit.js";

export default {
  id: "swp",
  name: "SWP Calculator",
  desc: "Systematic withdrawal plan calculator",
  cat: "retirement",
  icon: "wallet",
  color: "green",
  tag: "new", // "popular" | "new" (optional badge)
  order: 100, // position in the "All calculators" list

  inputs: [
    N("c", "Total investment", MONEY, 100000, 100000000, 50000, 5000000),
    N("w", "Monthly withdrawal", MONEY, 1000, 1000000, 1000, 30000),
    N("r", "Expected return (p.a.)", PCT, 1, 20, 0.5, 8),
    N("y", "Time period", YR, 1, 40, 1, 15),
  ],

  calc: (v) => {
    const r = v.r / 1200;
    let b = v.c,
      out = 0,
      ex = 0;
    const yr = [];
    for (let m = 1; m <= v.y * 12; m++) {
      b = b * (1 + r);
      const w = mn(v.w, b);
      b -= w;
      out += w;
      if (b <= 0 && !ex) ex = m;
      if (m % 12 === 0) yr.push({ l: m / 12, v: [mx(0, b)] });
    }
    return {
      hl: [
        "Final balance",
        short(mx(0, b)),
        ex
          ? `Money runs out after ${Math.floor(ex / 12)} yrs ${ex % 12} mo`
          : `Total withdrawn ${short(out)}`,
      ],
      rows: [
        ["Initial investment", v.c],
        ["Total withdrawn", out, "g"],
        ["Final balance", mx(0, b), "b"],
        ["Sustainable monthly withdrawal (to last full period)", emiOf(v.c, v.r, v.y * 12) / (1 + r)],
      ],
      verdict: ex
        ? {
            tone: "bad",
            text: "Withdrawals exhaust your corpus before the end of the period. Reduce the withdrawal or extend the horizon.",
          }
        : { tone: "good", text: "Your corpus lasts the full period at this withdrawal rate." },
      bars: {
        title: "Balance remaining by year",
        names: ["Balance"],
        colors: [COL.green],
        data: yr.filter(
          (_, i, a) => a.length <= 25 || i % Math.ceil(a.length / 25) === 0 || i === a.length - 1,
        ),
      },
    };
  },

  about: "Each month the balance earns return and then the withdrawal is paid out.",
};
