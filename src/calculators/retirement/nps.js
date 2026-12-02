/**
 * NPS Calculator
 * National Pension Scheme returns
 */
import { N, MONEY, PCT, YR, COL, inr, short, sipFV, growth } from "@/lib/calc-kit.js";

export default {
  id: "nps",
  name: "NPS Calculator",
  desc: "National Pension Scheme returns",
  cat: "retirement",
  icon: "landmark",
  color: "red",
  order: 230, // position in the "All calculators" list

  inputs: [
    N("p", "Monthly contribution", MONEY, 500, 200000, 500, 5000),
    N("age", "Current age", YR, 18, 59, 1, 30),
    N("r", "Expected return (p.a.)", PCT, 6, 14, 0.5, 10),
    N("ann", "Corpus used for annuity", PCT, 40, 100, 5, 40),
    N("ar", "Expected annuity rate", PCT, 4, 10, 0.25, 6),
  ],

  calc: (v) => {
    const Y = 60 - v.age,
      c = sipFV(v.p, v.r, Y * 12),
      inv = v.p * Y * 12,
      a = (c * v.ann) / 100;
    return {
      hl: ["Total corpus at 60", short(c), `Monthly pension ≈ ${inr((a * v.ar) / 1200)}`],
      rows: [
        ["Total invested", inv],
        ["Interest earned", c - inv, "g"],
        ["Lump sum withdrawal (tax-free)", c - a, "b"],
        ["Used to buy annuity", a],
        ["Estimated monthly pension", (a * v.ar) / 1200, "g"],
      ],
      donut: [
        ["Lump sum", c - a, COL.green],
        ["Annuity", a, COL.red],
      ],
      bars: growth(
        Y,
        (y) => v.p * 12 * y,
        (y) => sipFV(v.p, v.r, 12 * y),
      ),
    };
  },

  about:
    "At 60 you must use at least 40% of the corpus to buy an annuity; up to 60% can be withdrawn tax-free. Pension income from the annuity is taxable.",
};
