/**
 * Rental Yield Calculator
 * Calculate property rental ROI
 */
import { N, MONEY, MO, pct } from "@/lib/calc-kit.js";

export default {
  id: "rental-yield",
  name: "Rental Yield Calculator",
  desc: "Calculate property rental ROI",
  cat: "property",
  icon: "percent",
  color: "indigo",
  order: 340, // position in the "All calculators" list

  inputs: [
    N("v", "Property value", MONEY, 500000, 100000000, 100000, 6000000),
    N("rent", "Monthly rent", MONEY, 1000, 1000000, 500, 20000),
    N("exp", "Annual costs (maintenance, tax, insurance)", MONEY, 0, 2000000, 1000, 30000),
    N("vac", "Vacant months per year", MO, 0, 6, 1, 1),
  ],

  calc: (v) => {
    const gross = ((v.rent * 12) / v.v) * 100,
      ni = v.rent * (12 - v.vac) - v.exp,
      net = (ni / v.v) * 100;
    return {
      hl: ["Net rental yield", pct(net), `Gross yield ${pct(gross)}`],
      rows: [
        ["Annual rent (full occupancy)", v.rent * 12],
        ["Rent lost to vacancy", v.rent * v.vac, "r"],
        ["Annual costs", v.exp, "r"],
        ["Net annual income", ni, "g"],
      ],
      verdict: {
        tone: net >= 3 ? "good" : "warn",
        text:
          net >= 3
            ? "A healthy yield for Indian residential property (typically 2–4%)."
            : "Below typical residential yields — appreciation would need to do the heavy lifting.",
      },
    };
  },

  about: "Gross yield = annual rent / property value. Net yield deducts vacancy and running costs.",
};
