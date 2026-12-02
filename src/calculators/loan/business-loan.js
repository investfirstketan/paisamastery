/**
 * Business Loan EMI Calculator
 * Plan your business loan EMIs
 */
import { N, MONEY, PCT, YR, emiOf, loanResult } from "@/lib/calc-kit.js";

export default {
  id: "business-loan",
  name: "Business Loan EMI Calculator",
  desc: "Plan your business loan EMIs",
  cat: "loan",
  icon: "briefcase",
  color: "coral",
  order: 380, // position in the "All calculators" list

  inputs: [
    N("L", "Loan amount", MONEY, 50000, 100000000, 10000, 2000000),
    N("r", "Interest rate (p.a.)", PCT, 8, 30, 0.25, 15),
    N("y", "Tenure", YR, 1, 10, 1, 4),
    N("f", "Processing fee", PCT, 0, 4, 0.25, 2),
  ],

  calc: (v) => {
    const fee = ((v.L * v.f) / 100) * 1.18,
      R = loanResult(v.L, v.r, v.y * 12);
    R.rows.push(
      ["Processing fee (incl. 18% GST)", fee, "r"],
      ["Effective total cost", emiOf(v.L, v.r, v.y * 12) * v.y * 12 + fee],
    );
    return R;
  },

  about: "Interest on business loans is a deductible business expense; the principal is not.",
};
