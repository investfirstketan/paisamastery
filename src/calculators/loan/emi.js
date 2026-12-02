/**
 * EMI Calculator
 * Calculate your loan EMIs easily
 */
import { N, MONEY, PCT, YR, loanResult } from "@/lib/calc-kit.js";

export default {
  id: "emi",
  name: "EMI Calculator",
  desc: "Calculate your loan EMIs easily",
  cat: "loan",
  icon: "card",
  color: "blue",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 30, // position in the "All calculators" list

  inputs: [
    N("L", "Loan amount", MONEY, 10000, 20000000, 10000, 1000000),
    N("r", "Interest rate (p.a.)", PCT, 1, 30, 0.05, 10),
    N("y", "Loan tenure", YR, 1, 30, 1, 5),
  ],

  calc: (v) => loanResult(v.L, v.r, v.y * 12),

  about:
    "EMI = P × r × (1+r)ⁿ / ((1+r)ⁿ − 1), where P is the loan amount, r the monthly interest rate and n the number of monthly instalments.",
};
