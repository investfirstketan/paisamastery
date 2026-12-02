/**
 * HRA Exemption Calculator
 * Calculate your HRA tax exemption
 */
import { N, S, MONEY, COL, mx, mn, inr } from "@/lib/calc-kit.js";

export default {
  id: "hra",
  name: "HRA Exemption Calculator",
  desc: "Calculate your HRA tax exemption",
  cat: "tax",
  icon: "home",
  color: "purple",
  order: 190, // position in the "All calculators" list

  inputs: [
    N("basic", "Monthly basic salary + DA", MONEY, 5000, 1000000, 1000, 50000),
    N("hra", "Monthly HRA received", MONEY, 0, 500000, 500, 20000),
    N("rent", "Monthly rent paid", MONEY, 0, 500000, 500, 18000),
    S(
      "metro",
      "City",
      [
        ["50", "Metro (Mumbai, Delhi, Kolkata, Chennai)"],
        ["40", "Non-metro"],
      ],
      "50",
    ),
  ],

  calc: (v) => {
    const a = v.hra * 12,
      b = mx(0, v.rent * 12 - 0.1 * v.basic * 12),
      c = (v.basic * 12 * +v.metro) / 100,
      ex = mn(a, b, c);
    return {
      hl: ["HRA exemption (yearly)", inr(ex), `Taxable HRA ${inr(a - ex)}`],
      rows: [
        ["Actual HRA received", a],
        ["Rent paid − 10% of salary", b],
        [`${v.metro}% of basic salary`, c],
        ["Exempt HRA (lowest of the three)", ex, "g"],
        ["Taxable HRA", a - ex, "r"],
      ],
      donut: [
        ["Exempt", ex, COL.green],
        ["Taxable", a - ex, COL.red],
      ],
    };
  },

  about:
    "Under Section 10(13A), the exemption is the lowest of: actual HRA, rent paid minus 10% of salary, or 50% (metro) / 40% (non-metro) of salary. Available only in the old tax regime.",
};
