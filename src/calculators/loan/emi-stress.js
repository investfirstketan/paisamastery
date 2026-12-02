/**
 * EMI Stress Indicator
 * Check debt health & loan consolidation
 */
import { N, MONEY, PCT, COL, mx, pct, emiOf } from "@/lib/calc-kit.js";

export default {
  id: "emi-stress",
  name: "EMI Stress Indicator",
  desc: "Check debt health & loan consolidation",
  cat: "loan",
  icon: "alert",
  color: "blue",
  tag: "new", // "popular" | "new" (optional badge)
  order: 180, // position in the "All calculators" list

  inputs: [
    N("inc", "Monthly take-home income", MONEY, 10000, 2000000, 1000, 100000),
    N("emi", "Total current EMIs", MONEY, 0, 1000000, 500, 30000),
    N("exp", "Essential monthly expenses", MONEY, 0, 1000000, 500, 35000),
    N("debt", "Total outstanding debt", MONEY, 0, 50000000, 10000, 1500000),
    N("avg", "Average interest rate on debt", PCT, 5, 36, 0.5, 14),
    N("cr", "Consolidation loan rate", PCT, 5, 25, 0.25, 11),
  ],

  calc: (v) => {
    const foir = (v.emi / v.inc) * 100,
      surplus = v.inc - v.emi - v.exp;
    const tone = foir < 30 ? "good" : foir < 40 ? "good" : foir < 50 ? "warn" : "bad",
      label = foir < 30 ? "Healthy" : foir < 40 ? "Manageable" : foir < 50 ? "Stretched" : "Critical";
    const months =
      v.emi > 0 && v.debt > 0
        ? (() => {
            const r = v.avg / 1200;
            const x = 1 - (v.debt * r) / v.emi;
            return x > 0 ? Math.ceil(-Math.log(x) / Math.log(1 + r)) : null;
          })()
        : 0;
    const newEmi = months ? emiOf(v.debt, v.cr, months) : 0;
    return {
      hl: ["EMI-to-income ratio", pct(foir, 1), label],
      rows: [
        ["Monthly surplus after EMIs & expenses", surplus, surplus >= 0 ? "g" : "r"],
        ["Implied months to clear debt", months === null ? "Never (EMI below interest)" : months + " months"],
        ["EMI if consolidated at " + v.cr + "%", months ? newEmi : "–", "b"],
        ["Monthly saving from consolidation", months ? v.emi - newEmi : "–", "g"],
      ],
      verdict: {
        tone,
        text:
          foir < 30
            ? "Your debt is well within safe limits (under 30%)."
            : foir < 40
              ? "Acceptable, but avoid taking on new loans."
              : foir < 50
                ? "Your EMIs are high. Consider prepaying costly loans or consolidating."
                : "Over half your income goes to EMIs. Prioritise reducing debt and consider consolidation.",
      },
      donut: [
        ["EMIs", v.emi, COL.red],
        ["Expenses", v.exp, COL.orange],
        ["Surplus", mx(0, surplus), COL.green],
      ],
    };
  },

  about:
    "Lenders typically prefer a FOIR (fixed obligations to income ratio) below 40–50%. Consolidation keeps the same payoff period at a lower rate.",
};
