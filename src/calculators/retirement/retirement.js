/**
 * Retirement Calculator
 * Plan your retirement corpus
 */
import { N, MONEY, PCT, YR, COL, pw, mx, mn, inr, short, sipFV, lumpFV } from "@/lib/calc-kit.js";

export default {
  id: "retirement",
  name: "Retirement Calculator",
  desc: "Plan your retirement corpus",
  cat: "retirement",
  icon: "briefcase",
  color: "red",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 60, // position in the "All calculators" list

  inputs: [
    N("age", "Current age", YR, 18, 60, 1, 30),
    N("ret", "Retirement age", YR, 40, 75, 1, 60),
    N("life", "Life expectancy", YR, 60, 100, 1, 85),
    N("exp", "Current monthly expenses", MONEY, 5000, 500000, 1000, 50000),
    N("inf", "Inflation", PCT, 2, 12, 0.5, 6),
    N("pre", "Return before retirement", PCT, 4, 18, 0.5, 12),
    N("post", "Return after retirement", PCT, 3, 12, 0.5, 7),
    N("sav", "Existing retirement savings", MONEY, 0, 50000000, 50000, 500000),
  ],

  calc: (v) => {
    const Y = v.ret - v.age,
      Nn = v.life - v.ret;
    if (Y <= 0) return { error: "Retirement age must be greater than current age." };
    if (Nn <= 0) return { error: "Life expectancy must be greater than retirement age." };
    const E = v.exp * 12 * pw(1 + v.inf / 100, Y),
      rr = (1 + v.post / 100) / (1 + v.inf / 100) - 1;
    const corpus = Math.abs(rr) < 1e-9 ? E * Nn : ((E * (1 - pw(1 + rr, -Nn))) / rr) * (1 + rr);
    const fvS = lumpFV(v.sav, v.pre, Y),
      gap = mx(0, corpus - fvS),
      sip = gap / sipFV(1, v.pre, Y * 12);
    return {
      hl: ["Retirement corpus needed", short(corpus), `Monthly SIP required: ${inr(sip)}`],
      rows: [
        ["Years to retirement", Y + " years"],
        ["Monthly expenses at retirement", E / 12],
        ["Existing savings will grow to", fvS, "g"],
        ["Shortfall to build", gap, "r"],
        ["Monthly SIP needed", sip, "b"],
      ],
      donut: [
        ["From existing savings", mn(fvS, corpus), COL.green],
        ["To be built via SIP", gap, COL.red],
      ],
      verdict:
        gap === 0
          ? { tone: "good", text: "Your existing savings are on track to cover your retirement needs." }
          : null,
    };
  },

  about:
    "Expenses are inflated to your retirement age, then the corpus is the present value (at retirement) of inflation-growing expenses over your retirement years, discounted at the post-retirement return.",
};
