/**
 * Loan Prepayment Calculator
 * Calculate savings from prepayment
 */
import { N, S, MONEY, PCT, YR, MO, COL, mx, mn, inr, emiOf } from "@/lib/calc-kit.js";

export default {
  id: "prepayment",
  name: "Loan Prepayment Calculator",
  desc: "Calculate savings from prepayment",
  cat: "loan",
  icon: "down",
  color: "blue",
  order: 170, // position in the "All calculators" list

  inputs: [
    N("L", "Outstanding loan", MONEY, 100000, 50000000, 10000, 3000000),
    N("r", "Interest rate (p.a.)", PCT, 5, 20, 0.05, 8.5),
    N("y", "Remaining tenure", YR, 1, 30, 1, 20),
    N("pp", "Prepayment amount", MONEY, 10000, 10000000, 10000, 300000),
    N("at", "Prepay after (months)", MO, 1, 120, 1, 12),
    S(
      "mode",
      "After prepayment",
      [
        ["tenure", "Reduce tenure"],
        ["emi", "Reduce EMI"],
      ],
      "tenure",
    ),
  ],

  calc: (v) => {
    const n = v.y * 12,
      r = v.r / 1200,
      e0 = emiOf(v.L, v.r, n),
      base = e0 * n - v.L;
    if (v.at >= n) return { error: "Prepayment month must be within the loan tenure." };
    let b = v.L,
      e = e0,
      int = 0,
      m = 0;
    while (b > 0.5 && m < 1200) {
      m++;
      const it = b * r;
      int += it;
      b -= mn(e - it, b);
      if (m === v.at) {
        b = mx(0, b - v.pp);
        if (v.mode === "emi" && b > 0) e = emiOf(b, v.r, n - m);
      }
    }
    return {
      hl: [
        "Interest saved",
        inr(base - int),
        v.mode === "tenure" ? `Loan ends ${n - m} months earlier` : `New EMI ${inr(e)}`,
      ],
      rows: [
        ["Original EMI", e0],
        ["Interest without prepayment", base],
        ["Interest with prepayment", int, "g"],
        ["Original tenure", n + " months"],
        ["New tenure", m + " months", "b"],
        ...(v.mode === "emi" ? [["New EMI", e, "b"]] : []),
      ],
      donut: [
        ["Interest paid", int, COL.orange],
        ["Interest saved", base - int, COL.green],
      ],
    };
  },

  about:
    "The prepayment is applied to principal in the chosen month. Reducing tenure usually saves more interest than reducing EMI.",
};
