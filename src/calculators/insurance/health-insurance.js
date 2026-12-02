/**
 * Health Insurance Calculator
 * Calculate health cover needs
 */
import { N, S, MONEY, YR, COL, mx, mn, short } from "@/lib/calc-kit.js";

export default {
  id: "health-insurance",
  name: "Health Insurance Calculator",
  desc: "Calculate health cover needs",
  cat: "insurance",
  icon: "heart",
  color: "cyan",
  order: 260, // position in the "All calculators" list

  inputs: [
    N("age", "Age of eldest member", YR, 18, 80, 1, 35),
    S(
      "fam",
      "Members to cover",
      [
        ["1", "Just me"],
        ["2", "Me + spouse"],
        ["3", "Family of 3"],
        ["4", "Family of 4"],
        ["6", "Family incl. parents"],
      ],
      "3",
    ),
    S(
      "city",
      "City type",
      [
        ["1", "Metro"],
        ["0.8", "Tier-2 city"],
        ["0.6", "Tier-3 / town"],
      ],
      "1",
    ),
    S(
      "pre",
      "Pre-existing conditions?",
      [
        ["0", "No"],
        ["1", "Yes"],
      ],
      "0",
    ),
    N("have", "Existing cover (incl. employer)", MONEY, 0, 10000000, 50000, 500000),
  ],

  calc: (v) => {
    let rec =
      1000000 * +v.city * (1 + 0.35 * (+v.fam - 1)) * (v.age > 45 ? 1.5 : 1) * (v.pre === "1" ? 1.25 : 1);
    rec = Math.ceil(rec / 500000) * 500000;
    const gap = mx(0, rec - v.have);
    return {
      hl: ["Recommended cover", short(rec), gap ? `Gap of ${short(gap)}` : "You're adequately covered"],
      rows: [
        ["Recommended family floater", rec],
        ["Existing cover", v.have],
        ["Additional cover needed", gap, gap ? "r" : "g"],
        ["Cost-effective way to fill gap", "Super top-up plan"],
      ],
      donut: [
        ["Existing", mn(v.have, rec), COL.green],
        ["Gap", gap, COL.red],
      ],
      verdict: gap
        ? {
            tone: "warn",
            text: "Consider a super top-up policy — it adds large cover at a low premium above your base policy.",
          }
        : { tone: "good", text: "Your current cover meets the recommended level." },
    };
  },

  about:
    "A rule-of-thumb estimate: ₹10L base for an individual in a metro, adjusted for family size, city, age above 45 and pre-existing conditions. Employer cover ends when you change jobs, so keep a personal policy too.",
};
