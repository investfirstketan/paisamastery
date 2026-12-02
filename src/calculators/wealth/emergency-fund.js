/**
 * Emergency Fund SIP Planner
 * Build your emergency fund with SIP
 */
import { N, MONEY, PCT, MO, COL, pw, mx, mn, inr, sipFV } from "@/lib/calc-kit.js";

export default {
  id: "emergency-fund",
  name: "Emergency Fund SIP Planner",
  desc: "Build your emergency fund with SIP",
  cat: "wealth",
  icon: "shield",
  color: "orange",
  tag: "new", // "popular" | "new" (optional badge)
  order: 310, // position in the "All calculators" list

  inputs: [
    N("exp", "Monthly essential expenses", MONEY, 5000, 500000, 1000, 40000),
    N("cov", "Months of cover", MO, 3, 12, 1, 6),
    N("sav", "Current emergency savings", MONEY, 0, 5000000, 5000, 50000),
    N("m", "Build it within", MO, 3, 48, 1, 12),
    N("r", "Return (liquid fund)", PCT, 3, 9, 0.25, 6.5),
  ],

  calc: (v) => {
    const t = v.exp * v.cov,
      fs = v.sav * pw(1 + v.r / 1200, v.m),
      gap = mx(0, t - fs),
      sip = gap / sipFV(1, v.r, v.m);
    return {
      hl: ["Monthly SIP needed", inr(sip), `Target fund ${inr(t)}`],
      rows: [
        ["Target emergency fund", t],
        ["Current savings will grow to", fs, "g"],
        ["Gap", gap, "r"],
        ["Suggested home", "Liquid fund / sweep FD"],
      ],
      donut: [
        ["Already saved", mn(fs, t), COL.green],
        ["To build", gap, COL.orange],
      ],
    };
  },

  about:
    "Keep 6–12 months of essential expenses in a liquid, low-risk place that you can access within a day.",
};
