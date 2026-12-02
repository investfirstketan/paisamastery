/**
 * Profit Margin Calculator
 * Calculate business profit margins
 */
import { N, MONEY, COL, mx, inr, pct } from "@/lib/calc-kit.js";

export default {
  id: "profit-margin",
  name: "Profit Margin Calculator",
  desc: "Calculate business profit margins",
  cat: "business",
  icon: "trend",
  color: "coral",
  order: 360, // position in the "All calculators" list

  inputs: [
    N("rev", "Revenue", MONEY, 1000, 1000000000, 1000, 1000000),
    N("cogs", "Cost of goods sold", MONEY, 0, 1000000000, 1000, 600000),
    N("opex", "Operating expenses", MONEY, 0, 1000000000, 1000, 250000),
  ],

  calc: (v) => {
    const gp = v.rev - v.cogs,
      np = gp - v.opex;
    return {
      hl: ["Net profit margin", pct((np / v.rev) * 100, 1), `Net profit ${inr(np)}`],
      rows: [
        ["Gross profit", gp, gp >= 0 ? "g" : "r"],
        ["Gross margin", pct((gp / v.rev) * 100, 1)],
        ["Net profit", np, np >= 0 ? "g" : "r"],
        ["Net margin", pct((np / v.rev) * 100, 1)],
        ["Markup on cost", pct(v.cogs ? (gp / v.cogs) * 100 : 0, 1)],
      ],
      donut: [
        ["COGS", v.cogs, COL.slate],
        ["Operating expenses", v.opex, COL.orange],
        ["Net profit", mx(0, np), COL.green],
      ],
    };
  },

  about:
    "Gross margin = (revenue − COGS) / revenue. Net margin also deducts operating expenses. Markup = gross profit / COGS.",
};
