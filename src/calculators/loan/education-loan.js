/**
 * Education Loan Calculator
 * Plan your education financing
 */
import { N, MONEY, PCT, YR, loanResult } from "@/lib/calc-kit.js";

export default {
  id: "education-loan",
  name: "Education Loan Calculator",
  desc: "Plan your education financing",
  cat: "loan",
  icon: "grad",
  color: "indigo",
  order: 150, // position in the "All calculators" list

  inputs: [
    N("L", "Loan amount", MONEY, 50000, 10000000, 10000, 1500000),
    N("r", "Interest rate (p.a.)", PCT, 6, 16, 0.05, 10),
    N("m", "Moratorium (course + grace)", YR, 0, 6, 0.5, 4),
    N("y", "Repayment tenure", YR, 1, 15, 1, 10),
  ],

  calc: (v) => {
    const acc = ((v.L * v.r) / 100) * v.m,
      P = v.L + acc,
      R = loanResult(P, v.r, v.y * 12);
    R.rows.unshift(["Interest accrued during moratorium", acc, "r"], ["Principal when EMIs start", P]);
    R.rows.push(["Sec 80E: entire interest deductible for up to 8 years", "Old regime", "g"]);
    return R;
  },

  about:
    "Simple interest accrues during the moratorium and is added to the principal before EMIs begin (as most Indian banks do).",
};
