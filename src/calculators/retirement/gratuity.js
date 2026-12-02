/**
 * Gratuity Calculator
 * Calculate your gratuity amount
 */
import { N, MONEY, YR, MO, mx, mn, inr } from "@/lib/calc-kit.js";

export default {
  id: "gratuity",
  name: "Gratuity Calculator",
  desc: "Calculate your gratuity amount",
  cat: "retirement",
  icon: "coins",
  color: "red",
  order: 250, // position in the "All calculators" list

  inputs: [
    N("s", "Last drawn monthly basic + DA", MONEY, 5000, 1000000, 1000, 60000),
    N("y", "Years of service", YR, 1, 45, 1, 10),
    N("m", "Additional months", MO, 0, 11, 1, 7),
  ],

  calc: (v) => {
    const yrs = v.y + (v.m >= 6 ? 1 : 0),
      g = (15 / 26) * v.s * yrs,
      cap = 2000000;
    return {
      hl: ["Gratuity payable", inr(mn(g, cap)), `${yrs} years counted`],
      rows: [
        ["Service counted", yrs + " years"],
        ["Formula", "15/26 × salary × years"],
        ["Calculated gratuity", g],
        ["Tax-exempt limit", cap, "g"],
        ["Taxable portion", mx(0, g - cap), "r"],
      ],
      verdict:
        v.y < 5
          ? {
              tone: "warn",
              text: "Gratuity is normally payable only after 5 years of continuous service (except on death or disability).",
            }
          : null,
    };
  },

  about:
    "For employees covered under the Payment of Gratuity Act: 15 days' wages (salary/26 × 15) for each completed year; 6+ months is rounded up. Tax exemption for private employees is capped at ₹20 lakh.",
};
