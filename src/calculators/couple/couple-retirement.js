/**
 * Couple Retirement Calculator
 * Plan one retirement corpus that lasts both your lifetimes
 */
import {
  N,
  T2,
  H,
  MONEY,
  PCT,
  YR,
  COL,
  pw,
  mx,
  mn,
  inr,
  short,
  lumpFV,
  series,
  stepSIP,
  duo,
} from "@/lib/calc-kit.js";

export default {
  id: "couple-retirement",
  name: "Couple Retirement Calculator",
  desc: "Plan one retirement corpus that lasts both your lifetimes",
  cat: "couple",
  icon: "sunset",
  color: "purple",
  tag: "new", // "popular" | "new" (optional badge)
  related: ["couple-sip", "retirement", "nps"], // calculator ids shown under "You may also like"
  order: 440, // position in the "All calculators" list

  inputs: [
    T2("n1", "n2", "Your names", "You", "Partner"),
    H("Ages"),
    N("a1", "Your age", YR, 20, 65, 1, 32),
    N("a2", "Partner's age", YR, 20, 65, 1, 30),
    N("ret", "Retire when you turn", YR, 40, 75, 1, 60),
    N("plan", "Plan until the younger of you turns", YR, 70, 100, 1, 90),
    H("Household expenses"),
    N("exp", "Current monthly household expenses", MONEY, 10000, 1000000, 1000, 70000),
    N("pct", "Expenses in retirement (% of today's)", PCT, 50, 120, 5, 80),
    N("inf", "Inflation", PCT, 2, 12, 0.5, 6),
    H("Savings & returns"),
    N("sav", "Combined retirement savings today", MONEY, 0, 100000000, 50000, 1500000),
    N("s1", "Your monthly retirement SIP", MONEY, 0, 500000, 500, 10000),
    N("s2", "Partner's monthly retirement SIP", MONEY, 0, 500000, 500, 8000),
    N("su", "Annual step-up (both)", PCT, 0, 20, 1, 5),
    N("pre", "Return before retirement", PCT, 4, 18, 0.5, 11),
    N("post", "Return after retirement", PCT, 3, 12, 0.5, 7),
  ],

  calc: (v) => {
    const { a, b, pos, obj } = duo(v),
      Y = v.ret - v.a1;
    if (Y <= 0) return { error: "Your retirement age must be greater than your current age." };
    const pAge = v.a2 + Y,
      Nn = v.plan - mn(v.ret, pAge);
    if (Nn <= 0)
      return { error: "‘Plan until’ age must be greater than the younger partner's age at retirement." };
    const E = ((v.exp * v.pct) / 100) * 12 * pw(1 + v.inf / 100, Y),
      rr = (1 + v.post / 100) / (1 + v.inf / 100) - 1;
    const corpus = Math.abs(rr) < 1e-9 ? E * Nn : ((E * (1 - pw(1 + rr, -Nn))) / rr) * (1 + rr);
    const fvS = lumpFV(v.sav, v.pre, Y),
      A = stepSIP(v.s1, v.su, v.pre, Y),
      B = stepSIP(v.s2, v.su, v.pre, Y),
      proj = fvS + A.b + B.b,
      gap = mx(0, corpus - proj);
    const sh = v.s1 + v.s2 ? v.s1 / (v.s1 + v.s2) : 0.5,
      extra = gap / stepSIP(1, v.su, v.pre, Y).b;
    return {
      hl: [
        "Retirement corpus you'll need",
        short(corpus),
        `Projected savings ${short(proj)} · ${gap ? "shortfall " + short(gap) : "you're on track"}`,
      ],
      rows: [
        ["Years until you retire", Y + " years"],
        [`${pos(b)} age when you retire`, pAge + " years"],
        ["Retirement years to fund", Nn + " years"],
        ["Monthly expenses at retirement", E / 12],
        ["Corpus needed", corpus, "b"],
        ["Existing savings will grow to", fvS],
        [`${pos(a)} SIPs will grow to`, A.b, "g"],
        [`${pos(b)} SIPs will grow to`, B.b, "g"],
        ["Projected corpus", proj, "b"],
        [gap ? "Shortfall" : "Surplus", gap || proj - corpus, gap ? "r" : "g"],
      ],
      verdict: gap
        ? {
            tone: "warn",
            text: `To close the gap, increase your combined retirement SIP by about ${inr(extra)} a month, for example ${inr(extra * sh)} from ${obj(a)} and ${inr(extra * (1 - sh))} from ${obj(b)}, stepping up ${v.su}% a year.`,
          }
        : {
            tone: "good",
            text: `You're on track. Your projected savings beat the target by ${short(proj - corpus)}, enough to fund ${Nn} years of retirement together.`,
          },
      donut: [
        ["Existing savings", fvS, COL.slate],
        [`${pos(a)} SIPs`, A.b, COL.green],
        [`${pos(b)} SIPs`, B.b, COL.pink],
        ["Shortfall", gap, COL.red],
      ],
      bars: {
        title: "Retirement savings over time",
        names: ["Existing savings", a, b],
        colors: [COL.slate, COL.green, COL.pink],
        data: series(Y, (y) => [lumpFV(v.sav, v.pre, y), A.yr[y - 1].b, B.yr[y - 1].b]),
      },
    };
  },

  about:
    "You both stop working when you reach your retirement age. Household expenses are inflated to that date, and the corpus must last until the younger partner reaches the ‘plan until’ age, so whoever outlives the other is still covered. The corpus is the present value of inflation-rising expenses, discounted at the post-retirement return. Both SIPs step up once a year.",
};
