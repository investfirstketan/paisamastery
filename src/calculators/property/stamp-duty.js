/**
 * Stamp Duty Calculator
 * Calculate property stamp duty
 */
import { N, S, MONEY, PCT, COL, inr } from "@/lib/calc-kit.js";

export default {
  id: "stamp-duty",
  name: "Stamp Duty Calculator",
  desc: "Calculate property stamp duty",
  cat: "property",
  icon: "file",
  color: "indigo",
  order: 330, // position in the "All calculators" list

  inputs: [
    N("v", "Property value", MONEY, 500000, 100000000, 100000, 7500000),
    S(
      "st",
      "State (indicative rate)",
      [
        ["6", "Maharashtra (6%)"],
        ["5", "Karnataka (5%)"],
        ["6|d", "Delhi – men (6%)"],
        ["4|d", "Delhi – women (4%)"],
        ["7", "Tamil Nadu (7%)"],
        ["7|u", "Uttar Pradesh (7%)"],
        ["4.9", "Gujarat (4.9%)"],
        ["6|w", "West Bengal (6%)"],
        ["5|r", "Rajasthan (5%)"],
        ["8|k", "Kerala (8%)"],
      ],
      "6",
    ),
    N("reg", "Registration fee", PCT, 0, 3, 0.1, 1),
  ],

  calc: (v) => {
    const rate = parseFloat(v.st);
    const sd = (v.v * rate) / 100,
      rg = (v.v * v.reg) / 100;
    return {
      hl: ["Total stamp duty + registration", inr(sd + rg), `${rate}% + ${v.reg}%`],
      rows: [
        ["Property value", v.v],
        ["Stamp duty", sd, "r"],
        ["Registration fee", rg, "r"],
        ["Total cost of property", v.v + sd + rg, "b"],
      ],
      donut: [
        ["Property", v.v, COL.slate],
        ["Stamp duty", sd, COL.indigo],
        ["Registration", rg, COL.orange],
      ],
    };
  },

  about:
    "Rates are indicative and change frequently; many states add metro cess, give concessions for women buyers, or cap registration fees. Check your state's registration portal before paying.",
};
