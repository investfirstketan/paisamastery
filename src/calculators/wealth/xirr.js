/**
 * XIRR Investment Calculator
 * Calculate true annualised return (XIRR) for SIP investments
 */
import { N, MONEY, MO, COL, pw, mx, pct } from "@/lib/calc-kit.js";

export default {
  id: "xirr",
  name: "XIRR Investment Calculator",
  desc: "Calculate true annualised return (XIRR) for SIP investments",
  cat: "wealth",
  icon: "trend",
  color: "green",
  tag: "new", // "popular" | "new" (optional badge)
  order: 80, // position in the "All calculators" list

  inputs: [
    N("p", "Monthly SIP amount", MONEY, 500, 200000, 500, 10000),
    N("m", "Number of months invested", MO, 2, 480, 1, 36),
    N("v", "Current value", MONEY, 1000, 100000000, 1000, 450000),
  ],

  calc: (v) => {
    const inv = v.p * v.m,
      f = (r) => (Math.abs(r) < 1e-10 ? v.p * v.m : v.p * ((pw(1 + r, v.m) - 1) / r) * (1 + r)) - v.v;
    let lo = -0.2,
      hi = 0.3;
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2;
      if (f(mid) > 0) hi = mid;
      else lo = mid;
    }
    const rm = (lo + hi) / 2,
      x = (pw(1 + rm, 12) - 1) * 100;
    return {
      hl: ["XIRR (annualised)", pct(x), `Absolute return ${pct((v.v / inv - 1) * 100)}`],
      rows: [
        ["Total invested", inv],
        ["Current value", v.v],
        ["Gain / loss", v.v - inv, v.v >= inv ? "g" : "r"],
        ["Average holding period", ((v.m + 1) / 2 / 12).toFixed(1) + " years"],
      ],
      donut: [
        ["Invested", inv, COL.slate],
        ["Gain", mx(0, v.v - inv), COL.green],
      ],
    };
  },

  about:
    "XIRR finds the single annual rate that makes the monthly SIP cash flows grow to the current value. It assumes equal instalments at the start of each month.",
};
