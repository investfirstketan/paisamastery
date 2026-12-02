/**
 * Personal Loan EMI Calculator
 * Calculate personal loan EMIs
 */
import { N, MONEY, PCT, YR, loanResult } from "@/lib/calc-kit.js";

export default {
  id: "personal-loan",
  name: "Personal Loan EMI Calculator",
  desc: "Calculate personal loan EMIs",
  cat: "loan",
  icon: "rupee",
  color: "blue",
  order: 140, // position in the "All calculators" list

  inputs: [
    N("L", "Loan amount", MONEY, 10000, 5000000, 10000, 500000),
    N("r", "Interest rate (p.a.)", PCT, 8, 30, 0.25, 13),
    N("y", "Tenure", YR, 1, 7, 1, 3),
    N("f", "Processing fee", PCT, 0, 5, 0.25, 2),
  ],

  calc: (v) => {
    const fee = ((v.L * v.f) / 100) * 1.18,
      R = loanResult(v.L, v.r, v.y * 12);
    R.rows.push(["Processing fee (incl. 18% GST)", fee, "r"], ["Amount credited to you", v.L - fee]);
    return R;
  },

  about:
    "Processing fee is charged upfront and attracts 18% GST, so the amount you receive is lower than the sanctioned loan.",
};
