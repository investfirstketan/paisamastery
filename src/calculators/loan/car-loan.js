/**
 * Car Loan EMI Calculator
 * Calculate your car loan EMIs
 */
import { N, MONEY, PCT, YR, mx, emiOf, loanResult } from "@/lib/calc-kit.js";

export default {
  id: "car-loan",
  name: "Car Loan EMI Calculator",
  desc: "Calculate your car loan EMIs",
  cat: "loan",
  icon: "car",
  color: "blue",
  order: 130, // position in the "All calculators" list

  inputs: [
    N("price", "On-road price", MONEY, 100000, 10000000, 10000, 1000000),
    N("dp", "Down payment", MONEY, 0, 5000000, 10000, 200000),
    N("r", "Interest rate (p.a.)", PCT, 5, 20, 0.05, 9),
    N("y", "Loan tenure", YR, 1, 8, 1, 5),
  ],

  calc: (v) => {
    const L = mx(0, v.price - v.dp);
    if (!L) return { error: "Down payment covers the full price — no loan needed." };
    const R = loanResult(L, v.r, v.y * 12);
    R.rows.push(["Total cost of car (incl. down payment)", v.dp + emiOf(L, v.r, v.y * 12) * v.y * 12]);
    return R;
  },

  about: "Loan amount = on-road price − down payment.",
};
