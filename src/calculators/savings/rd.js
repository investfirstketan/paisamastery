/**
 * RD Calculator
 * Recurring deposit calculator
 */
import { N, MONEY, PCT, MO, COL, pw, inr } from "@/lib/calc-kit.js";

export default {
  id: "rd",
  name: "RD Calculator",
  desc: "Recurring deposit calculator",
  cat: "savings",
  icon: "coins",
  color: "orange",
  order: 280, // position in the "All calculators" list

  inputs: [
    N("p", "Monthly deposit", MONEY, 100, 500000, 100, 5000),
    N("r", "Interest rate (p.a.)", PCT, 3, 10, 0.05, 7),
    N("m", "Tenure", MO, 6, 120, 3, 36),
  ],

  calc: (v) => {
    let fv = 0;
    for (let i = 1; i <= v.m; i++) fv += v.p * pw(1 + v.r / 400, (v.m - i + 1) / 3);
    const inv = v.p * v.m;
    return {
      hl: ["Maturity value", inr(fv), `after ${v.m} months`],
      rows: [
        ["Total deposited", inv],
        ["Interest earned", fv - inv, "g"],
        ["Maturity value", fv, "b"],
      ],
      donut: [
        ["Deposited", inv, COL.slate],
        ["Interest", fv - inv, COL.orange],
      ],
    };
  },

  about:
    "Banks compound RD interest quarterly; each monthly instalment earns interest for its remaining tenure. Interest is taxable at your slab and TDS applies above ₹40,000 (₹50,000 for senior citizens) per year.",
};
