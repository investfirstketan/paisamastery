/**
 * Real Lumpsum Calculator
 * Understand the lumpsum value after adjusting for inflation
 */
import { N, MONEY, PCT, YR, COL, pw, short, pct, lumpFV, growth } from "@/lib/calc-kit.js";

export default {
  id: "real-lumpsum",
  name: "Real Lumpsum Calculator",
  desc: "Understand the lumpsum value after adjusting for inflation",
  cat: "wealth",
  icon: "target",
  color: "green",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 20, // position in the "All calculators" list

  inputs: [
    N("p", "Investment amount", MONEY, 5000, 10000000, 5000, 500000),
    N("r", "Expected return (p.a.)", PCT, 1, 30, 0.5, 12),
    N("y", "Time period", YR, 1, 40, 1, 10),
    N("i", "Inflation rate", PCT, 0, 12, 0.5, 6),
  ],

  calc: (v) => {
    const fv = lumpFV(v.p, v.r, v.y),
      real = fv / pw(1 + v.i / 100, v.y),
      realRate = ((1 + v.r / 100) / (1 + v.i / 100) - 1) * 100;
    return {
      hl: ["Future value", short(fv), `≈ ${short(real)} in today's money`],
      rows: [
        ["Amount invested", v.p],
        ["Estimated returns", fv - v.p, "g"],
        ["Future value (nominal)", fv],
        ["Inflation-adjusted value", real, "b"],
        ["Real rate of return", pct(realRate)],
      ],
      donut: [
        ["Invested", v.p, COL.slate],
        ["Returns", fv - v.p, COL.green],
      ],
      bars: growth(
        v.y,
        () => v.p,
        (y) => lumpFV(v.p, v.r, y),
      ),
    };
  },

  about: "Future value = P × (1 + r)^t. Real rate of return = (1 + return) / (1 + inflation) − 1.",
};
