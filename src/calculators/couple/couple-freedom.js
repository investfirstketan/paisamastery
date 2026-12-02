/**
 * Couple Financial Freedom Calculator
 * When can you both stop working for money?
 */
import {
  N,
  T2,
  MONEY,
  PCT,
  YR,
  COL,
  pw,
  mx,
  mn,
  pct,
  series,
  duo,
  ageLine,
  ym,
  monthYear,
} from "@/lib/calc-kit.js";

export default {
  id: "couple-freedom",
  name: "Couple Financial Freedom Calculator",
  desc: "When can you both stop working for money?",
  cat: "couple",
  icon: "flag",
  color: "green",
  tag: "new", // "popular" | "new" (optional badge)
  related: ["couple-retirement", "swp", "emergency-fund"], // calculator ids shown under "You may also like"
  order: 460, // position in the "All calculators" list

  inputs: [
    T2("n1", "n2", "Your names", "You", "Partner"),
    N("a1", "Your age", YR, 18, 65, 1, 30),
    N("a2", "Partner's age", YR, 18, 65, 1, 29),
    N("exp", "Monthly household expenses", MONEY, 10000, 1000000, 1000, 60000),
    N("inf", "Inflation", PCT, 2, 12, 0.5, 6),
    N("sav", "Current combined investments", MONEY, 0, 200000000, 50000, 2000000),
    N("s1", "Your monthly investment", MONEY, 0, 500000, 1000, 25000),
    N("s2", "Partner's monthly investment", MONEY, 0, 500000, 1000, 20000),
    N("su", "Annual step-up (both)", PCT, 0, 20, 1, 8),
    N("r", "Expected return (p.a.)", PCT, 4, 18, 0.5, 11),
    N("swr", "Safe withdrawal rate", PCT, 2.5, 5, 0.1, 3.5),
  ],

  calc: (v) => {
    const { a, b } = duo(v),
      rm = v.r / 1200,
      need0 = (v.exp * 12) / (v.swr / 100);
    let P = v.sav,
      x1 = v.s1,
      x2 = v.s2,
      inv = 0,
      m = 0,
      need = need0;
    const yr = [];
    for (m = 1; m <= 600; m++) {
      if (m > 1 && (m - 1) % 12 === 0) {
        x1 *= 1 + v.su / 100;
        x2 *= 1 + v.su / 100;
      }
      P = (P + x1 + x2) * (1 + rm);
      inv += x1 + x2;
      need = need0 * pw(1 + v.inf / 100, m / 12);
      if (m % 12 === 0) yr.push([P, need]);
      if (P >= need) {
        if (m % 12) yr.push([P, need]);
        break;
      }
    }
    const ok = P >= need,
      prog = (v.sav / need0) * 100;
    const bars = {
      title: "Portfolio vs freedom number over time",
      names: ["Portfolio"],
      colors: [COL.green],
      line: "Freedom number",
      data: series(yr.length, (y) => [yr[y - 1][0]]).map((d) => ({ ...d, t: yr[d.l - 1][1] })),
    };
    if (!ok)
      return {
        hl: ["Financial freedom", "50+ years away", "Increase investments or reduce expenses"],
        rows: [
          ["Freedom number today", need0],
          ["Already covered", pct(prog, 1)],
        ],
        verdict: {
          tone: "bad",
          text: "At this pace your portfolio won't catch up with your rising expenses within 50 years.",
        },
        bars,
      };
    const y = m / 12;
    return {
      hl: [
        "Financially free in",
        ym(m),
        `by ${monthYear(m)}, when ${ageLine(a, b, v.a1 + Math.floor(y), v.a2 + Math.floor(y))}`,
      ],
      rows: [
        ["Freedom number today", need0],
        ["Freedom number then (inflation-adjusted)", need, "b"],
        ["Already covered today", pct(prog, 1), "g"],
        ["Combined monthly investment today", v.s1 + v.s2],
        ["Total you'll invest", inv],
        ["Monthly passive income at freedom", (need * v.swr) / 100 / 12, "g"],
        [
          "Your household savings rate",
          v.s1 + v.s2 ? `${Math.round(((v.s1 + v.s2) / (v.s1 + v.s2 + v.exp)) * 100)}% of income` : "–",
        ],
      ],
      verdict: {
        tone: "good",
        text: `From then on, withdrawing ${v.swr}% a year can cover your household expenses, so work becomes a choice, not a necessity.`,
      },
      donut: [
        ["Already invested", mn(v.sav, need0), COL.green],
        ["Still to build (today's value)", mx(0, need0 - v.sav), COL.slate],
      ],
      bars,
    };
  },

  about:
    "Your freedom number is annual household expenses ÷ safe withdrawal rate (3.5% ≈ 29× expenses). It rises with inflation every year, and you're free once your portfolio catches up. Indian planners often use 3–3.5% rather than the US ‘4% rule’ because of higher inflation. ‘Savings rate’ assumes your income = investments + expenses.",
};
