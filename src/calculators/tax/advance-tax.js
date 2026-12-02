/**
 * Advance Tax Calculator
 * Calculate quarterly advance tax
 */
import { N, MONEY, COL, mx, inr } from "@/lib/calc-kit.js";

export default {
  id: "advance-tax",
  name: "Advance Tax Calculator",
  desc: "Calculate quarterly advance tax",
  cat: "tax",
  icon: "clock",
  color: "purple",
  order: 220, // position in the "All calculators" list

  inputs: [
    N("tax", "Estimated total tax for the year", MONEY, 0, 10000000, 1000, 250000),
    N("tds", "TDS / TCS already deducted", MONEY, 0, 10000000, 1000, 60000),
  ],

  calc: (v) => {
    const net = mx(0, v.tax - v.tds);
    if (net < 10000)
      return {
        hl: ["Advance tax not required", inr(net), "Net liability is below ₹10,000"],
        rows: [
          ["Total tax", v.tax],
          ["TDS / TCS", v.tds],
          ["Net liability", net],
        ],
        verdict: {
          tone: "good",
          text: "No advance tax instalments needed. Pay any balance as self-assessment tax before filing.",
        },
      };
    const q = [
      ["By 15 June", 0.15],
      ["By 15 September", 0.45],
      ["By 15 December", 0.75],
      ["By 15 March", 1],
    ];
    return {
      hl: ["Net advance tax", inr(net), "payable in 4 instalments"],
      rows: q.map(([d, c], i) => [`${d} (cumulative ${c * 100}%)`, net * (c - (i ? q[i - 1][1] : 0))]),
      bars: {
        title: "Cumulative amount due",
        names: ["Paid"],
        colors: [COL.purple],
        data: q.map(([d, c]) => ({ l: d.replace("By 15 ", "").slice(0, 3), v: [net * c] })),
      },
    };
  },

  about:
    "Advance tax applies when net tax liability is ₹10,000 or more. Late or short payment attracts interest under Sections 234B/234C. Presumptive-income taxpayers (44AD/44ADA) pay 100% by 15 March.",
};
