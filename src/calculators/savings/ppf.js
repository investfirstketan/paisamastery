/**
 * PPF Calculator
 * Public Provident Fund calculator
 */
import { N, S, MONEY, PCT, COL, short, growth } from "@/lib/calc-kit.js";

export default {
  id: "ppf",
  name: "PPF Calculator",
  desc: "Public Provident Fund calculator",
  cat: "savings",
  icon: "landmark",
  color: "orange",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 410, // position in the "All calculators" list

  inputs: [
    N("p", "Yearly investment", MONEY, 500, 150000, 500, 150000),
    N("r", "Interest rate (p.a.)", PCT, 6, 9, 0.1, 7.1),
    S(
      "y",
      "Duration",
      [
        ["15", "15 years"],
        ["20", "20 years (1 extension)"],
        ["25", "25 years (2 extensions)"],
        ["30", "30 years (3 extensions)"],
      ],
      "15",
    ),
  ],

  calc: (v) => {
    const Y = +v.y;
    let b = 0;
    const pts = [];
    for (let y = 1; y <= Y; y++) {
      b = (b + v.p) * (1 + v.r / 100);
      pts.push([v.p * y, b]);
    }
    const inv = v.p * Y;
    return {
      hl: ["Maturity value", short(b), "tax-free"],
      rows: [
        ["Total invested", inv],
        ["Interest earned", b - inv, "g"],
        ["Maturity value", b, "b"],
      ],
      donut: [
        ["Invested", inv, COL.slate],
        ["Interest", b - inv, COL.orange],
      ],
      bars: growth(
        Y,
        (y) => pts[y - 1][0],
        (y) => pts[y - 1][1],
      ),
    };
  },

  about:
    "Assumes you deposit before 5 April each year to earn interest for the full year. PPF is EEE: deposits qualify for 80C (old regime), interest and maturity are tax-free. Max ₹1.5 lakh per year.",
};
