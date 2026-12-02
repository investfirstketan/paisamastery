/**
 * SIP Couple Calculator
 * Plan joint SIPs and see the wealth you'll build together
 */
import { N, T2, MONEY, PCT, YR, COL, pw, inr, short, esc, series, stepSIP } from "@/lib/calc-kit.js";

export default {
  id: "couple-sip",
  name: "SIP Couple Calculator",
  desc: "Plan joint SIPs and see the wealth you'll build together",
  cat: "couple",
  icon: "couple",
  color: "pink",
  tag: "new", // "popular" | "new" (optional badge)
  related: ["real-sip", "step-up-sip", "child-education"], // calculator ids shown under "You may also like"
  order: 430, // position in the "All calculators" list

  inputs: [
    T2("n1", "n2", "Your names", "You", "Partner"),
    N("p1", "Your monthly SIP", MONEY, 500, 200000, 500, 15000),
    N("p2", "Partner's monthly SIP", MONEY, 0, 200000, 500, 10000),
    N("su", "Annual step-up (both partners)", PCT, 0, 25, 1, 10),
    N("r", "Expected return (p.a.)", PCT, 1, 30, 0.5, 12),
    N("y", "Time period", YR, 1, 40, 1, 15),
    N("i", "Inflation rate", PCT, 0, 12, 0.5, 6),
    N("goal", "Shared goal in today's value (set 0 to skip)", MONEY, 0, 100000000, 100000, 10000000),
  ],

  calc: (v) => {
    const a = esc(String(v.n1 || "").trim() || "You"),
      b = esc(String(v.n2 || "").trim() || "Partner");
    const pos = (n) => (n === "You" ? "Your" : n + "'s"),
      obj = (n) => (n === "You" ? "you" : n === "Partner" ? "your partner" : n);
    const A = stepSIP(v.p1, v.su, v.r, v.y),
      B = stepSIP(v.p2, v.su, v.r, v.y),
      tot = A.b + B.b,
      inv = A.inv + B.inv,
      real = tot / pw(1 + v.i / 100, v.y),
      sa = inv ? A.inv / inv : 1;
    const rows = [
      [`${pos(a)} corpus`, A.b],
      [`${pos(b)} corpus`, B.b],
      ["Total invested together", inv],
      ["Estimated returns", tot - inv, "g"],
      ["Inflation-adjusted value", real, "b"],
      ["Combined SIP today", v.p1 + v.p2],
      [`Combined SIP in year ${v.y}`, A.amt + B.amt],
      ["Contribution split", `${a} ${Math.round(sa * 100)}% · ${b} ${100 - Math.round(sa * 100)}%`],
      ["Tax-free equity LTCG limit", "₹2.5 L a year (₹1.25 L each)", "g"],
    ];
    let verdict = {
      tone: "good",
      text: `Tip: keep SIPs in each partner's own name, funded from their own income. You both get the ₹1.25 lakh tax-free LTCG limit every year, effectively doubling it for your household.`,
    };
    if (v.goal > 0) {
      const gf = v.goal * pw(1 + v.i / 100, v.y);
      rows.splice(5, 0, ["Shared goal in future value", gf]);
      if (tot >= gf)
        verdict = {
          tone: "good",
          text: `You're on track! Together you'll build ${short(tot)}, which is ${short(tot - gf)} more than your goal of ${short(gf)}.`,
        };
      else {
        const extra = (gf - tot) / stepSIP(1, v.su, v.r, v.y).b;
        verdict = {
          tone: "warn",
          text: `You're ${short(gf - tot)} short of your goal of ${short(gf)}. Add about ${inr(extra)} a month to your combined SIP (for example ${inr(extra * sa)} from ${obj(a)} and ${inr(extra * (1 - sa))} from ${obj(b)}) to get there.`,
        };
      }
    }
    return {
      hl: ["Your combined corpus", short(tot), `≈ ${short(real)} in today's money`],
      rows,
      verdict,
      donut: [
        [`${pos(a)} investment`, A.inv, COL.green],
        [`${pos(b)} investment`, B.inv, COL.pink],
        ["Returns", tot - inv, COL.blue],
      ],
      bars: {
        title: "Combined growth over time",
        names: [a, b],
        colors: [COL.green, COL.pink],
        data: series(v.y, (y) => [A.yr[y - 1].b, B.yr[y - 1].b]),
      },
    };
  },

  about:
    "Each partner's SIP is invested at the start of every month and compounded monthly, and both SIPs rise once a year by the step-up percentage. Your shared goal is grown by inflation to its future value, and any shortfall is converted into the extra combined SIP needed (with the same step-up). Invest from each partner's own income: money one spouse gifts the other is clubbed with the giver's income for tax (Section 64).",
};
