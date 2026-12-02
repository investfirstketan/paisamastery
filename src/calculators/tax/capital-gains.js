/**
 * Capital Gains Tax Calculator
 * Calculate tax on investments gains
 */
import { N, S, MONEY, PCT, MO, COL, mx, inr, pct } from "@/lib/calc-kit.js";

export default {
  id: "capital-gains",
  name: "Capital Gains Tax Calculator",
  desc: "Calculate tax on investments gains",
  cat: "tax",
  icon: "trend",
  color: "purple",
  order: 210, // position in the "All calculators" list

  inputs: [
    S(
      "asset",
      "Asset type",
      [
        ["eq", "Listed equity / equity MF"],
        ["prop", "Property / land"],
        ["gold", "Gold / unlisted shares"],
        ["debt", "Debt MF (bought after Apr 2023)"],
      ],
      "eq",
    ),
    N("buy", "Purchase price", MONEY, 1000, 100000000, 1000, 500000),
    N("sell", "Sale price", MONEY, 1000, 100000000, 1000, 900000),
    N("hold", "Holding period", MO, 1, 360, 1, 30),
    N("slab", "Your income tax slab", PCT, 0, 30, 5, 30),
  ],

  calc: (v) => {
    const g = v.sell - v.buy;
    let type,
      tax = 0,
      note = "";
    if (g <= 0)
      return {
        hl: ["Capital loss", inr(-g), "No tax payable"],
        rows: [
          ["Purchase price", v.buy],
          ["Sale price", v.sell],
          ["Loss (can be carried forward 8 yrs)", -g, "r"],
        ],
      };
    if (v.asset === "eq") {
      if (v.hold > 12) {
        type = "Long-term";
        tax = mx(0, g - 125000) * 0.125;
        note = "12.5% on gains above ₹1.25 lakh";
      } else {
        type = "Short-term";
        tax = g * 0.2;
        note = "20% flat";
      }
    } else if (v.asset === "debt") {
      type = "Taxed at slab";
      tax = (g * v.slab) / 100;
      note = "Always taxed at your slab rate";
    } else {
      const lt = v.hold > 24;
      type = lt ? "Long-term" : "Short-term";
      tax = lt ? g * 0.125 : (g * v.slab) / 100;
      note = lt ? "12.5% without indexation" : "Taxed at your slab rate";
    }
    tax *= 1.04;
    return {
      hl: ["Tax payable", inr(tax), `${type} – ${note}`],
      rows: [
        ["Capital gain", g, "g"],
        ["Gain type", type],
        ["Tax (incl. 4% cess)", tax, "r"],
        ["Net gain after tax", g - tax, "b"],
        ["Effective tax on gain", pct((tax / g) * 100, 1)],
      ],
      donut: [
        ["Net gain", g - tax, COL.green],
        ["Tax", tax, COL.purple],
      ],
    };
  },

  about:
    "Rates per Finance Act 2024 (sales after 23 July 2024): listed equity STCG 20%, LTCG 12.5% above ₹1.25L; property and gold LTCG 12.5% after 24 months. Property bought before 23 July 2024 may choose 20% with indexation — not modelled here. Surcharge not included.",
};
