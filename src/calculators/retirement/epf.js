/**
 * EPF Calculator
 * Employee Provident Fund calculator
 */
import { N, MONEY, PCT, YR, COL, short, growth } from "@/lib/calc-kit.js";

export default {
  id: "epf",
  name: "EPF Calculator",
  desc: "Employee Provident Fund calculator",
  cat: "retirement",
  icon: "piggy",
  color: "red",
  order: 240, // position in the "All calculators" list

  inputs: [
    N("basic", "Monthly basic + DA", MONEY, 5000, 500000, 500, 40000),
    N("age", "Current age", YR, 18, 57, 1, 28),
    N("ret", "Retirement age", YR, 45, 60, 1, 58),
    N("g", "Annual salary increase", PCT, 0, 20, 0.5, 7),
    N("r", "EPF interest rate", PCT, 6, 10, 0.05, 8.25),
    N("bal", "Current EPF balance", MONEY, 0, 10000000, 5000, 200000),
  ],

  calc: (v) => {
    const Y = v.ret - v.age;
    if (Y <= 0) return { error: "Retirement age must be greater than current age." };
    let b = v.bal,
      s = v.basic,
      inv = 0;
    const pts = [];
    for (let y = 1; y <= Y; y++) {
      for (let m = 0; m < 12; m++) {
        const c = s * (0.12 + 0.0367);
        b += c;
        inv += c;
        b *= 1 + v.r / 1200;
      }
      pts.push([v.bal + inv, b]);
      s *= 1 + v.g / 100;
    }
    return {
      hl: ["EPF corpus at retirement", short(b), `in ${Y} years`],
      rows: [
        ["Your contribution (12%)", (inv * 0.12) / 0.1567],
        ["Employer contribution to EPF (3.67%)", (inv * 0.0367) / 0.1567],
        ["Interest earned", b - v.bal - inv, "g"],
        ["Total corpus", b, "b"],
      ],
      donut: [
        ["Contributions + opening balance", v.bal + inv, COL.slate],
        ["Interest", b - v.bal - inv, COL.green],
      ],
      bars: growth(
        Y,
        (y) => pts[y - 1][0],
        (y) => pts[y - 1][1],
      ),
    };
  },

  about:
    "Employee contributes 12% of basic+DA; of the employer's 12%, 3.67% goes to EPF (8.33% goes to EPS pension). Interest is compounded on the running balance.",
};
