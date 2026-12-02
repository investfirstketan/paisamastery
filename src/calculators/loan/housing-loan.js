/**
 * Housing Loan Calculator
 * Buy now vs delay analysis
 */
import { N, MONEY, PCT, YR, COL, pw, short, emiOf } from "@/lib/calc-kit.js";

export default {
  id: "housing-loan",
  name: "Housing Loan Calculator",
  desc: "Buy now vs delay analysis",
  cat: "loan",
  icon: "building",
  color: "indigo",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 420, // position in the "All calculators" list

  inputs: [
    N("price", "Property price today", MONEY, 1000000, 100000000, 100000, 7000000),
    N("ap", "Property price growth", PCT, 0, 15, 0.5, 6),
    N("d", "Delay purchase by", YR, 1, 10, 1, 3),
    N("dp", "Down payment", PCT, 10, 50, 1, 20),
    N("r", "Loan interest rate", PCT, 5, 14, 0.05, 8.5),
    N("y", "Loan tenure", YR, 5, 30, 1, 20),
    N("rent", "Monthly rent meanwhile", MONEY, 0, 500000, 500, 22000),
    N("ret", "Return on savings meanwhile", PCT, 3, 15, 0.5, 7),
  ],

  calc: (v) => {
    const n = v.y * 12,
      p2 = v.price * pw(1 + v.ap / 100, v.d),
      L1 = v.price * (1 - v.dp / 100),
      L2 = p2 * (1 - v.dp / 100),
      e1 = emiOf(L1, v.r, n),
      e2 = emiOf(L2, v.r, n);
    const rent = v.rent * 12 * v.d,
      dpGain = ((v.price * v.dp) / 100) * (pw(1 + v.ret / 100, v.d) - 1);
    const now = (v.price * v.dp) / 100 + e1 * n,
      later = (p2 * v.dp) / 100 + e2 * n + rent - dpGain,
      diff = later - now;
    return {
      hl: [
        diff > 0 ? "Buying now saves you" : "Waiting saves you",
        short(Math.abs(diff)),
        `vs buying in ${v.d} years`,
      ],
      rows: [
        ["Price if you buy later", p2, "r"],
        ["EMI if you buy now", e1],
        ["EMI if you buy later", e2],
        ["Rent paid while waiting", rent, "r"],
        ["Growth on saved down payment", dpGain, "g"],
        ["Total cost – buy now", now, "b"],
        ["Total cost – buy later", later, "b"],
      ],
      verdict: {
        tone: diff > 0 ? "good" : "warn",
        text:
          diff > 0
            ? "Rising prices and rent outweigh what you'd earn by waiting."
            : "Waiting is cheaper under these assumptions — but only if prices grow as slowly as you've assumed.",
      },
      donut: [
        ["Buy now", now, COL.green],
        ["Buy later", later, COL.indigo],
      ],
    };
  },

  about:
    "Compares the total outlay (down payment + all EMIs) of buying now versus later, adding rent paid while waiting and subtracting what your down payment earns in the meantime.",
};
