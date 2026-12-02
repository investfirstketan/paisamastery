/**
 * FD Calculator
 * Fixed deposit with inflation adjustment
 */
import { N, S, MONEY, PCT, YR, COL, pw, inr, pct, lumpFV } from "@/lib/calc-kit.js";

export default {
  id: "fd",
  name: "FD Calculator",
  desc: "Fixed deposit with inflation adjustment",
  cat: "savings",
  icon: "piggy",
  color: "orange",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 400, // position in the "All calculators" list

  inputs: [
    N("p", "Deposit amount", MONEY, 1000, 50000000, 1000, 500000),
    N("r", "Interest rate (p.a.)", PCT, 3, 10, 0.05, 7),
    N("y", "Tenure", YR, 0.25, 10, 0.25, 5),
    S(
      "c",
      "Compounding",
      [
        ["4", "Quarterly"],
        ["12", "Monthly"],
        ["2", "Half-yearly"],
        ["1", "Yearly"],
      ],
      "4",
    ),
    N("i", "Inflation", PCT, 0, 12, 0.5, 6),
    N("t", "Your tax slab", PCT, 0, 30, 5, 20),
  ],

  calc: (v) => {
    const fv = lumpFV(v.p, v.r, v.y, +v.c),
      int = fv - v.p,
      tax = ((int * v.t) / 100) * 1.04,
      post = fv - tax,
      real = post / pw(1 + v.i / 100, v.y),
      postRate = (pw(post / v.p, 1 / v.y) - 1) * 100;
    return {
      hl: ["Maturity value", inr(fv), `Post-tax ${inr(post)}`],
      rows: [
        ["Interest earned", int, "g"],
        ["Tax on interest (incl. cess)", tax, "r"],
        ["Post-tax maturity", post],
        ["Value in today's money", real, "b"],
        ["Post-tax return", pct(postRate)],
        [
          "Real return after inflation",
          pct(((1 + postRate / 100) / (1 + v.i / 100) - 1) * 100),
          postRate > v.i ? "g" : "r",
        ],
      ],
      donut: [
        ["Deposit", v.p, COL.slate],
        ["Interest after tax", int - tax, COL.orange],
        ["Tax", tax, COL.red],
      ],
    };
  },

  about:
    "FD interest is fully taxable at your slab rate. The real return shows whether your FD is beating inflation after tax.",
};
