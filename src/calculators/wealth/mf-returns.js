/**
 * Mutual Fund Returns
 * Calculate mutual fund investment returns
 */
import { N, S, MONEY, PCT, YR, COL, short, sipFV, lumpFV, growth } from "@/lib/calc-kit.js";

export default {
  id: "mf-returns",
  name: "Mutual Fund Returns",
  desc: "Calculate mutual fund investment returns",
  cat: "wealth",
  icon: "chart",
  color: "green",
  order: 90, // position in the "All calculators" list

  inputs: [
    S(
      "mode",
      "Investment type",
      [
        ["sip", "SIP (monthly)"],
        ["lump", "Lumpsum"],
      ],
      "sip",
    ),
    N("p", "Amount", MONEY, 500, 10000000, 500, 10000),
    N("r", "Expected return (p.a.)", PCT, 1, 30, 0.5, 12),
    N("y", "Time period", YR, 1, 40, 1, 10),
    N("er", "Expense ratio", PCT, 0, 2.5, 0.05, 1),
  ],

  calc: (v) => {
    const net = v.r - v.er,
      sip = v.mode === "sip",
      inv = sip ? v.p * v.y * 12 : v.p;
    const val = (r) => (sip ? sipFV(v.p, r, v.y * 12) : lumpFV(v.p, r, v.y)),
      fv = val(net),
      gross = val(v.r);
    return {
      hl: ["Estimated value", short(fv), `after ${v.er}% expense ratio`],
      rows: [
        ["Total invested", inv],
        ["Estimated returns", fv - inv, "g"],
        ["Value at gross return", gross],
        ["Cost of expense ratio", gross - fv, "r"],
      ],
      donut: [
        ["Invested", inv, COL.slate],
        ["Returns", fv - inv, COL.green],
      ],
      bars: growth(
        v.y,
        (y) => (sip ? v.p * 12 * y : v.p),
        (y) => (sip ? sipFV(v.p, net, 12 * y) : lumpFV(v.p, net, y)),
      ),
    };
  },

  about:
    "Returns are compounded at (expected return − expense ratio) so you can see how much fund costs take away over time.",
};
