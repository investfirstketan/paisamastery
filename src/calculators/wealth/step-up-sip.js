/**
 * Step-up SIP Calculator
 * SIP with annual increase in investment
 */
import { N, MONEY, PCT, YR, COL, short, sipFV, growth } from "@/lib/calc-kit.js";

export default {
  id: "step-up-sip",
  name: "Step-up SIP Calculator",
  desc: "SIP with annual increase in investment",
  cat: "wealth",
  icon: "trend",
  color: "green",
  order: 110, // position in the "All calculators" list

  inputs: [
    N("p", "Starting monthly SIP", MONEY, 500, 200000, 500, 10000),
    N("s", "Annual step-up", PCT, 0, 50, 1, 10),
    N("r", "Expected return (p.a.)", PCT, 1, 30, 0.5, 12),
    N("y", "Time period", YR, 1, 40, 1, 15),
  ],

  calc: (v) => {
    const r = v.r / 1200;
    let b = 0,
      inv = 0,
      p = v.p;
    const pts = [];
    for (let m = 1; m <= v.y * 12; m++) {
      if (m > 1 && (m - 1) % 12 === 0) p *= 1 + v.s / 100;
      b = (b + p) * (1 + r);
      inv += p;
      if (m % 12 === 0) pts.push([inv, b]);
    }
    const flat = sipFV(v.p, v.r, v.y * 12);
    return {
      hl: ["Maturity value", short(b), `${short(b - flat)} more than a flat SIP`],
      rows: [
        ["Total invested", inv],
        ["Estimated returns", b - inv, "g"],
        ["Final monthly SIP", p],
        ["Flat SIP value (no step-up)", flat],
      ],
      donut: [
        ["Invested", inv, COL.slate],
        ["Returns", b - inv, COL.green],
      ],
      bars: growth(
        v.y,
        (y) => pts[y - 1][0],
        (y) => pts[y - 1][1],
      ),
    };
  },

  about:
    "Your SIP amount rises by the step-up percentage at the start of every year; each instalment compounds monthly.",
};
