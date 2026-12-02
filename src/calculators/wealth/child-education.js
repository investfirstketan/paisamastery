/**
 * Child Education SIP Planner
 * Plan SIP for your child's education
 */
import { N, MONEY, PCT, YR, COL, pw, mx, mn, inr, short, sipFV, lumpFV } from "@/lib/calc-kit.js";

export default {
  id: "child-education",
  name: "Child Education SIP Planner",
  desc: "Plan SIP for your child's education",
  cat: "wealth",
  icon: "grad",
  color: "green",
  tag: "new", // "popular" | "new" (optional badge)
  order: 120, // position in the "All calculators" list

  inputs: [
    N("cost", "Education cost today", MONEY, 100000, 20000000, 50000, 2500000),
    N("y", "Years until needed", YR, 1, 25, 1, 15),
    N("inf", "Education inflation", PCT, 3, 15, 0.5, 10),
    N("r", "Expected return (p.a.)", PCT, 4, 18, 0.5, 12),
    N("s", "Savings already set aside", MONEY, 0, 10000000, 10000, 100000),
  ],

  calc: (v) => {
    const fc = v.cost * pw(1 + v.inf / 100, v.y),
      fs = lumpFV(v.s, v.r, v.y),
      gap = mx(0, fc - fs),
      sip = gap / sipFV(1, v.r, v.y * 12);
    return {
      hl: ["Monthly SIP needed", inr(sip), `Target ${short(fc)} in ${v.y} years`],
      rows: [
        ["Future cost of education", fc],
        ["Existing savings will grow to", fs, "g"],
        ["Gap to fund", gap, "r"],
        ["Total you'll invest via SIP", sip * v.y * 12],
      ],
      donut: [
        ["Existing savings", mn(fs, fc), COL.green],
        ["SIP contribution", gap, COL.blue],
      ],
    };
  },

  about:
    "Future cost = today's cost × (1 + education inflation)^years. The SIP covers whatever your current savings won't.",
};
