/**
 * NSC Calculator
 * National Savings Certificate
 */
import { N, MONEY, PCT, COL, inr, lumpFV, growth } from "@/lib/calc-kit.js";

export default {
  id: "nsc",
  name: "NSC Calculator",
  desc: "National Savings Certificate",
  cat: "savings",
  icon: "file",
  color: "orange",
  order: 300, // position in the "All calculators" list

  inputs: [
    N("p", "Investment amount", MONEY, 1000, 10000000, 1000, 100000),
    N("r", "Interest rate (p.a.)", PCT, 5, 10, 0.1, 7.7),
  ],

  calc: (v) => {
    const fv = lumpFV(v.p, v.r, 5);
    return {
      hl: ["Maturity value (5 years)", inr(fv), `Interest ${inr(fv - v.p)}`],
      rows: [
        ["Amount invested", v.p],
        ["Interest earned", fv - v.p, "g"],
        ["Maturity value", fv, "b"],
      ],
      donut: [
        ["Invested", v.p, COL.slate],
        ["Interest", fv - v.p, COL.orange],
      ],
      bars: growth(
        5,
        () => v.p,
        (y) => lumpFV(v.p, v.r, y),
      ),
    };
  },

  about:
    "NSC compounds annually and pays out at maturity after 5 years. Investment qualifies for 80C; interest is taxable but reinvested interest for the first 4 years also counts under 80C.",
};
