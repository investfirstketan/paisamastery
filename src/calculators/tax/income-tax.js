/**
 * Income Tax Calculator
 * Calculate tax under old & new regimes
 */
import { N, S, MONEY, COL, mx, mn, inr, pct, slabTax } from "@/lib/calc-kit.js";

export default {
  id: "income-tax",
  name: "Income Tax Calculator",
  desc: "Calculate tax under old & new regimes",
  cat: "tax",
  icon: "calc",
  color: "purple",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 50, // position in the "All calculators" list

  inputs: [
    N("inc", "Gross annual income", MONEY, 0, 10000000, 10000, 1500000),
    N("ded", "Deductions under old regime (80C, 80D, HRA, 24b…)", MONEY, 0, 1000000, 5000, 200000),
    S(
      "age",
      "Age group",
      [
        ["0", "Below 60"],
        ["1", "60 – 80"],
        ["2", "Above 80"],
      ],
      "0",
    ),
  ],

  calc: (v) => {
    const NEW = [
      [400000, 0],
      [800000, 5],
      [1200000, 10],
      [1600000, 15],
      [2000000, 20],
      [2400000, 25],
      [Infinity, 30],
    ];
    const exempt = [250000, 300000, 500000][+v.age];
    const OLD = [
      [exempt, 0],
      [500000, 5],
      [1000000, 20],
      [Infinity, 30],
    ];
    const tN = mx(0, v.inc - 75000);
    let taxN = slabTax(tN, NEW);
    if (tN <= 1200000) taxN = 0;
    else taxN = mn(taxN, tN - 1200000);
    const tO = mx(0, v.inc - 50000 - v.ded);
    let taxO = slabTax(tO, OLD);
    if (tO <= 500000) taxO = 0;
    taxN *= 1.04;
    taxO *= 1.04;
    const better = taxN <= taxO ? "New" : "Old",
      save = Math.abs(taxO - taxN);
    return {
      hl: [
        `Tax payable (${better} regime)`,
        inr(mn(taxN, taxO)),
        `Effective rate ${pct(v.inc ? (mn(taxN, taxO) / v.inc) * 100 : 0)}`,
      ],
      rows: [
        ["Taxable income – New regime", tN],
        ["Tax – New regime (incl. 4% cess)", taxN, "b"],
        ["Taxable income – Old regime", tO],
        ["Tax – Old regime (incl. 4% cess)", taxO, "b"],
        ["Monthly take-home (better regime)", (v.inc - mn(taxN, taxO)) / 12, "g"],
      ],
      verdict: {
        tone: "good",
        text:
          save < 1
            ? "Both regimes result in the same tax."
            : `The ${better} regime saves you ${inr(save)} this year.`,
      },
      donut: [
        ["New regime tax", taxN, COL.purple],
        ["Old regime tax", taxO, COL.slate],
      ],
    };
  },

  about:
    "New regime: slabs of 0/5/10/15/20/25/30% (₹4L steps), ₹75,000 standard deduction and Section 87A rebate up to ₹12L taxable income (with marginal relief). Old regime: 0/5/20/30% slabs, ₹50,000 standard deduction and rebate up to ₹5L. 4% health & education cess applied. Surcharge (income above ₹50L) is not included.",
};
