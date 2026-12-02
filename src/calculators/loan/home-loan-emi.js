/**
 * Home Loan EMI Calculator
 * Plan your home loan EMIs
 */
import { N, MONEY, PCT, YR, mn, inr, emiOf, amort, loanResult } from "@/lib/calc-kit.js";

export default {
  id: "home-loan-emi",
  name: "Home Loan EMI Calculator",
  desc: "Plan your home loan EMIs",
  cat: "loan",
  icon: "home",
  color: "blue",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 40, // position in the "All calculators" list

  inputs: [
    N("price", "Property price", MONEY, 500000, 50000000, 100000, 7500000),
    N("dp", "Down payment", PCT, 10, 90, 1, 20),
    N("r", "Interest rate (p.a.)", PCT, 5, 15, 0.05, 8.5),
    N("y", "Loan tenure", YR, 5, 30, 1, 20),
  ],

  calc: (v) => {
    const L = v.price * (1 - v.dp / 100),
      R = loanResult(L, v.r, v.y * 12),
      e = emiOf(L, v.r, v.y * 12);
    const firstYr = amort(L, v.r, v.y * 12)[0];
    R.rows.unshift(["Down payment", (v.price * v.dp) / 100]);
    R.rows.push(
      ["Year-1 interest (Sec 24b, max ₹2L)", mn(firstYr.i, 200000), "g"],
      ["Year-1 principal (Sec 80C, max ₹1.5L)", mn(firstYr.p, 150000), "g"],
    );
    R.verdict = {
      tone: "good",
      text: `Suggested minimum net monthly income for this EMI: ${inr(e / 0.4)} (keeping EMI ≤ 40% of income).`,
    };
    return R;
  },

  about:
    "Loan amount = property price − down payment. Tax benefits shown apply to the old tax regime for a self-occupied property.",
};
