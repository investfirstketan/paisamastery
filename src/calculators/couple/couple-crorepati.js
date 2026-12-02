/**
 * Couple Crorepati Calculator
 * Find out when you'll become crorepatis together
 */
import {
  N,
  T2,
  MONEY,
  PCT,
  YR,
  COL,
  pw,
  short,
  series,
  race,
  duo,
  ageLine,
  ym,
  monthYear,
} from "@/lib/calc-kit.js";

export default {
  id: "couple-crorepati",
  name: "Couple Crorepati Calculator",
  desc: "Find out when you'll become crorepatis together",
  cat: "couple",
  icon: "crown",
  color: "coral",
  tag: "new", // "popular" | "new" (optional badge)
  related: ["couple-sip", "step-up-sip", "real-sip"], // calculator ids shown under "You may also like"
  order: 450, // position in the "All calculators" list

  inputs: [
    T2("n1", "n2", "Your names", "You", "Partner"),
    N("target", "Target corpus", MONEY, 1000000, 1000000000, 500000, 10000000),
    N("a1", "Your age", YR, 18, 65, 1, 30),
    N("a2", "Partner's age", YR, 18, 65, 1, 28),
    N("s1", "Your monthly SIP", MONEY, 0, 500000, 500, 15000),
    N("s2", "Partner's monthly SIP", MONEY, 0, 500000, 500, 10000),
    N("su", "Annual step-up (both)", PCT, 0, 25, 1, 10),
    N("r", "Expected return (p.a.)", PCT, 4, 20, 0.5, 12),
    N("sav", "Existing investments (combined)", MONEY, 0, 100000000, 10000, 200000),
    N("inf", "Inflation", PCT, 0, 12, 0.5, 6),
  ],

  calc: (v) => {
    const { a, b, pos, obj } = duo(v);
    if (v.s1 + v.s2 === 0 && !v.sav)
      return { error: "Add a monthly SIP or existing investments to start your journey." };
    const sh = v.s1 + v.s2 ? v.s1 / (v.s1 + v.s2) : 0.5;
    const T = race(v.s1, v.s2, v.sav, v.su, v.r, v.target),
      A1 = race(v.s1, 0, v.sav * sh, v.su, v.r, v.target),
      B1 = race(0, v.s2, v.sav * (1 - sh), v.su, v.r, v.target);
    const bars = {
      title: "Combined growth over time",
      names: ["Existing investments", a, b],
      colors: [COL.slate, COL.green, COL.pink],
      data: series(T.yr.length, (y) => T.yr[y - 1]),
    };
    if (!T.m)
      return {
        hl: ["Target not reached", "50+ years", "Try a higher SIP, step-up or return"],
        rows: [
          ["Value after 50 years", T.x + T.A + T.B],
          ["Target", v.target],
        ],
        verdict: { tone: "bad", text: "At this pace you won't reach the target within 50 years." },
        bars,
      };
    const fin = T.x + T.A + T.B,
      yrs = T.m / 12,
      save = A1.m ? A1.m - T.m : null;
    return {
      hl: [
        `You'll reach ${short(v.target)} in`,
        ym(T.m),
        `by ${monthYear(T.m)}, when ${ageLine(a, b, v.a1 + Math.floor(yrs), v.a2 + Math.floor(yrs))}`,
      ],
      rows: [
        ["Total you'll invest together", T.inv],
        ["Returns earned", fin - T.inv, "g"],
        ["Corpus when you get there", fin, "b"],
        [`${pos(a)} SIPs contribute`, T.A],
        [`${pos(b)} SIPs contribute`, T.B],
        [`Time if ${obj(a)} invested alone`, A1.m ? ym(A1.m) : "50+ years"],
        [`Time if ${obj(b)} invested alone`, B1.m ? ym(B1.m) : "50+ years"],
        [`${short(v.target)} in today's money`, v.target / pw(1 + v.inf / 100, yrs), "b"],
      ],
      verdict: {
        tone: "good",
        text: save
          ? `Investing together gets you there ${ym(save)} sooner than ${a === "You" ? "you would" : a + " would"} alone.`
          : `Together you get there; alone, ${obj(a)} wouldn't reach it within 50 years.`,
      },
      donut: [
        ["Existing investments", T.x, COL.slate],
        [`${pos(a)} SIPs`, T.A, COL.green],
        [`${pos(b)} SIPs`, T.B, COL.pink],
      ],
      bars,
    };
  },

  about:
    "Each month both SIPs are invested and everything compounds at the expected return; SIPs rise once a year by the step-up. The ‘alone’ comparison runs the same maths with only one partner's SIP and their proportional share of existing investments. A crore in the future buys less than today, so its inflation-adjusted value is shown too.",
};
