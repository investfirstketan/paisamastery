/**
 * Loan Comparison Calculator
 * Compare different loan options
 */
import { N, MONEY, PCT, YR, COL, inr, emiOf } from "@/lib/calc-kit.js";

export default {
  id: "loan-compare",
  name: "Loan Comparison Calculator",
  desc: "Compare different loan options",
  cat: "loan",
  icon: "scale",
  color: "blue",
  tag: "new", // "popular" | "new" (optional badge)
  order: 160, // position in the "All calculators" list

  inputs: [
    N("L", "Loan amount", MONEY, 50000, 50000000, 10000, 2500000),
    N("ra", "Loan A – interest rate", PCT, 5, 25, 0.05, 8.75),
    N("ya", "Loan A – tenure", YR, 1, 30, 1, 20),
    N("fa", "Loan A – processing fee", PCT, 0, 3, 0.05, 0.5),
    N("rb", "Loan B – interest rate", PCT, 5, 25, 0.05, 8.4),
    N("yb", "Loan B – tenure", YR, 1, 30, 1, 20),
    N("fb", "Loan B – processing fee", PCT, 0, 3, 0.05, 1),
  ],

  calc: (v) => {
    const ea = emiOf(v.L, v.ra, v.ya * 12),
      eb = emiOf(v.L, v.rb, v.yb * 12),
      ta = ea * v.ya * 12 + (v.L * v.fa) / 100,
      tb = eb * v.yb * 12 + (v.L * v.fb) / 100,
      best = ta <= tb ? "A" : "B";
    return {
      hl: [`Loan ${best} is cheaper by`, inr(Math.abs(ta - tb)), "total cost incl. processing fee"],
      rows: [
        ["Loan A – EMI", ea],
        ["Loan A – total interest", ea * v.ya * 12 - v.L],
        ["Loan A – total cost", ta, "b"],
        ["Loan B – EMI", eb],
        ["Loan B – total interest", eb * v.yb * 12 - v.L],
        ["Loan B – total cost", tb, "b"],
      ],
      donut: [
        ["Loan A interest + fees", ta - v.L, COL.blue],
        ["Loan B interest + fees", tb - v.L, COL.orange],
      ],
    };
  },

  about: "Total cost = all EMIs + processing fee. A lower EMI isn't always cheaper if the tenure is longer.",
};
