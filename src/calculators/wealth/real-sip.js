/**
 * Real SIP Calculator
 * Understand the SIP value after adjusting for inflation
 */
import { N, MONEY, PCT, YR, COL, pw, short, sipFV, growth } from "@/lib/calc-kit.js";

export default {
  id: "real-sip",
  name: "Real SIP Calculator",
  desc: "Understand the SIP value after adjusting for inflation",
  cat: "wealth",
  icon: "trend",
  color: "green",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 10, // position in the "All calculators" list

  inputs: [
    N("p", "Monthly investment", MONEY, 500, 200000, 500, 10000),
    N("r", "Expected return (p.a.)", PCT, 1, 30, 0.5, 12),
    N("y", "Time period", YR, 1, 40, 1, 15),
    N("i", "Inflation rate", PCT, 0, 12, 0.5, 6),
  ],

  calc: (v) => {
    const n = v.y * 12,
      fv = sipFV(v.p, v.r, n),
      inv = v.p * n,
      real = fv / pw(1 + v.i / 100, v.y);
    return {
      hl: ["Future value", short(fv), `≈ ${short(real)} in today's money`],
      rows: [
        ["Total invested", inv],
        ["Estimated returns", fv - inv, "g"],
        ["Future value (nominal)", fv],
        ["Inflation-adjusted value", real, "b"],
        ["Purchasing power lost", fv - real, "r"],
      ],
      donut: [
        ["Invested", inv, COL.slate],
        ["Returns", fv - inv, COL.green],
      ],
      bars: growth(
        v.y,
        (y) => v.p * 12 * y,
        (y) => sipFV(v.p, v.r, 12 * y),
      ),
    };
  },

  about:
    "Future value = P × [((1+r)ⁿ − 1) / r] × (1+r), where r is the monthly return and n the number of months. The real value divides this by (1 + inflation)^years to show what it can buy in today's rupees.",
};
