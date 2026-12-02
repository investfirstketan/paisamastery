/**
 * Break-even Calculator
 * Calculate break-even point
 */
import { N, MONEY, COL, mx, inr, pct } from "@/lib/calc-kit.js";

export default {
  id: "break-even",
  name: "Break-even Calculator",
  desc: "Calculate break-even point",
  cat: "business",
  icon: "scale",
  color: "coral",
  order: 370, // position in the "All calculators" list

  inputs: [
    N("fc", "Fixed costs (monthly)", MONEY, 1000, 100000000, 1000, 200000),
    N("p", "Selling price per unit", MONEY, 1, 1000000, 1, 500),
    N("vc", "Variable cost per unit", MONEY, 0, 1000000, 1, 300),
  ],

  calc: (v) => {
    const cm = v.p - v.vc;
    if (cm <= 0) return { error: "Selling price must be higher than variable cost per unit." };
    const u = Math.ceil(v.fc / cm);
    return {
      hl: ["Break-even units", u.toLocaleString("en-IN"), `= ${inr(u * v.p)} in sales`],
      rows: [
        ["Contribution per unit", cm, "g"],
        ["Contribution margin", pct((cm / v.p) * 100, 1)],
        ["Break-even sales", u * v.p, "b"],
        ["Units for 20% profit on fixed costs", Math.ceil((v.fc * 1.2) / cm).toLocaleString("en-IN")],
      ],
      bars: {
        title: "Profit at different volumes",
        names: ["Profit"],
        colors: [COL.green],
        data: [0.5, 0.75, 1, 1.25, 1.5, 2].map((k) => ({
          l: Math.round(u * k),
          v: [mx(0, Math.round(u * k) * cm - v.fc)],
        })),
      },
    };
  },

  about: "Break-even units = fixed costs / (price − variable cost per unit).",
};
