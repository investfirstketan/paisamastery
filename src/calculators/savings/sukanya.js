/**
 * Sukanya Samriddhi Calculator
 * Calculate SSY maturity amount
 */
import { N, MONEY, PCT, YR, COL, mn, short, growth } from "@/lib/calc-kit.js";

export default {
  id: "sukanya",
  name: "Sukanya Samriddhi Calculator",
  desc: "Calculate SSY maturity amount",
  cat: "savings",
  icon: "heart",
  color: "orange",
  order: 290, // position in the "All calculators" list

  inputs: [
    N("p", "Yearly deposit", MONEY, 250, 150000, 250, 150000),
    N("age", "Girl's current age", YR, 0, 10, 1, 2),
    N("r", "Interest rate (p.a.)", PCT, 6, 10, 0.1, 8.2),
  ],

  calc: (v) => {
    let b = 0;
    const pts = [];
    for (let y = 1; y <= 21; y++) {
      if (y <= 15) b += v.p;
      b *= 1 + v.r / 100;
      pts.push([v.p * mn(y, 15), b]);
    }
    const inv = v.p * 15;
    return {
      hl: ["Maturity value", short(b), `when your daughter turns ${v.age + 21}`],
      rows: [
        ["Total deposited (15 years)", inv],
        ["Interest earned", b - inv, "g"],
        ["Maturity year", "Year 21 from opening"],
        ["Partial withdrawal (50%)", "At age 18 for education"],
      ],
      donut: [
        ["Deposited", inv, COL.slate],
        ["Interest", b - inv, COL.orange],
      ],
      bars: growth(
        21,
        (y) => pts[y - 1][0],
        (y) => pts[y - 1][1],
      ),
    };
  },

  about:
    "Deposits are made for 15 years; the account matures 21 years after opening. Interest is tax-free (EEE) and deposits qualify for 80C (old regime). Rate is set quarterly by the government.",
};
