/**
 * Life Insurance Calculator
 * Calculate life insurance needs
 */
import { N, MONEY, YR, COL, pw, mx, short } from "@/lib/calc-kit.js";

export default {
  id: "life-insurance",
  name: "Life Insurance Calculator",
  desc: "Calculate life insurance needs",
  cat: "insurance",
  icon: "umbrella",
  color: "cyan",
  order: 270, // position in the "All calculators" list

  inputs: [
    N("inc", "Annual income", MONEY, 100000, 50000000, 50000, 1200000),
    N("exp", "Your own annual expenses", MONEY, 0, 10000000, 10000, 300000),
    N("y", "Years until retirement", YR, 1, 45, 1, 25),
    N("liab", "Outstanding loans", MONEY, 0, 50000000, 50000, 2500000),
    N("goals", "Future goals (education, marriage)", MONEY, 0, 50000000, 50000, 2000000),
    N("sav", "Existing savings & investments", MONEY, 0, 50000000, 50000, 800000),
    N("have", "Existing life cover", MONEY, 0, 100000000, 100000, 5000000),
  ],

  calc: (v) => {
    const rr = 0.02,
      inc = mx(0, v.inc - v.exp),
      pv = (inc * (1 - pw(1 + rr, -v.y))) / rr,
      need = mx(0, pv + v.liab + v.goals - v.sav),
      gap = mx(0, need - v.have);
    return {
      hl: [
        "Total life cover needed",
        short(need),
        gap ? `Additional ${short(gap)} required` : "You're adequately covered",
      ],
      rows: [
        ["Income replacement (present value)", pv],
        ["Loans to repay", v.liab],
        ["Future goals", v.goals],
        ["Less: savings", -v.sav, "g"],
        ["Existing cover", v.have],
        ["Gap", gap, gap ? "r" : "g"],
      ],
      donut: [
        ["Income replacement", pv, COL.cyan],
        ["Loans", v.liab, COL.red],
        ["Goals", v.goals, COL.purple],
      ],
    };
  },

  about:
    "Human Life Value method: the present value of income your family would lose (net of your own expenses) at a 2% real rate, plus loans and goals, minus existing assets.",
};
