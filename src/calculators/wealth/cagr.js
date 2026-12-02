/**
 * CAGR Calculator
 * Calculate compound annual growth rate
 */
import { N, MONEY, YR, COL, pw, mn, pct, series } from "@/lib/calc-kit.js";

export default {
  id: "cagr",
  name: "CAGR Calculator",
  desc: "Calculate compound annual growth rate",
  cat: "wealth",
  icon: "trend",
  color: "green",
  order: 70, // position in the "All calculators" list

  inputs: [
    N("a", "Initial value", MONEY, 1000, 100000000, 1000, 100000),
    N("b", "Final value", MONEY, 1000, 100000000, 1000, 250000),
    N("y", "Duration", YR, 1, 50, 0.5, 5),
  ],

  calc: (v) => {
    const c = (pw(v.b / v.a, 1 / v.y) - 1) * 100,
      abs = (v.b / v.a - 1) * 100;
    return {
      hl: ["CAGR", pct(c), `Absolute return ${pct(abs)}`],
      rows: [
        ["Initial value", v.a],
        ["Final value", v.b],
        ["Total gain", v.b - v.a, v.b >= v.a ? "g" : "r"],
        ["Absolute return", pct(abs)],
        ["Money multiplied", (v.b / v.a).toFixed(2) + "×"],
      ],
      bars: {
        title: "Value at CAGR, year by year",
        names: ["Value"],
        colors: [COL.green],
        data: series(Math.ceil(v.y), (y) => [v.a * pw(1 + c / 100, mn(y, v.y))]),
      },
    };
  },

  about: "CAGR = (Final value / Initial value)^(1/years) − 1.",
};
