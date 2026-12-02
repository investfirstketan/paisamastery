/**
 * Couple Net Worth Calculator
 * See your combined net worth and who owns what
 */
import { N, T2, H, MONEY, COL, mx, short, pct, duo } from "@/lib/calc-kit.js";

export default {
  id: "couple-networth",
  name: "Couple Net Worth Calculator",
  desc: "See your combined net worth and who owns what",
  cat: "couple",
  icon: "pie",
  color: "indigo",
  tag: "new", // "popular" | "new" (optional badge)
  related: ["couple-freedom", "emi-stress", "emergency-fund"], // calculator ids shown under "You may also like"
  order: 470, // position in the "All calculators" list

  inputs: [
    T2("n1", "n2", "Your names", "You", "Partner"),
    H("Your assets"),
    N("c1", "Savings, FDs & cash", MONEY, 0, 50000000, 10000, 300000),
    N("i1", "Mutual funds & stocks", MONEY, 0, 100000000, 10000, 800000),
    N("r1", "EPF / PPF / NPS", MONEY, 0, 100000000, 10000, 600000),
    H("Partner's assets"),
    N("c2", "Savings, FDs & cash", MONEY, 0, 50000000, 10000, 200000),
    N("i2", "Mutual funds & stocks", MONEY, 0, 100000000, 10000, 500000),
    N("r2", "EPF / PPF / NPS", MONEY, 0, 100000000, 10000, 400000),
    H("Joint assets"),
    N("prop", "Property (current market value)", MONEY, 0, 500000000, 100000, 9000000),
    N("gold", "Gold, vehicles & other", MONEY, 0, 50000000, 10000, 800000),
    H("Liabilities"),
    N("hl", "Home loan outstanding (joint)", MONEY, 0, 200000000, 50000, 5000000),
    N("l1", "Your other loans & card dues", MONEY, 0, 20000000, 10000, 100000),
    N("l2", "Partner's other loans & card dues", MONEY, 0, 20000000, 10000, 0),
    H("Monthly"),
    N("mexp", "Monthly household expenses", MONEY, 10000, 1000000, 1000, 60000),
  ],

  calc: (v) => {
    const { a, b, pos } = duo(v),
      A1 = v.c1 + v.i1 + v.r1,
      A2 = v.c2 + v.i2 + v.r2,
      J = v.prop + v.gold,
      L = v.hl + v.l1 + v.l2,
      tot = A1 + A2 + J,
      NW = tot - L;
    const n1 = A1 - v.l1 + (J - v.hl) / 2,
      n2 = A2 - v.l2 + (J - v.hl) / 2,
      ratio = tot ? L / tot : 0,
      em = (v.c1 + v.c2) / v.mexp,
      fin = A1 + A2 + v.gold - v.l1 - v.l2;
    const tone = ratio < 0.3 ? "good" : ratio < 0.5 ? "warn" : "bad";
    const t1 =
      ratio < 0.3
        ? `Healthy balance sheet: debts are only ${pct(ratio * 100, 0)} of your assets.`
        : ratio < 0.5
          ? `Your debts are ${pct(ratio * 100, 0)} of assets. Manageable, but avoid new loans and prepay costly ones first.`
          : `Debts are ${pct(ratio * 100, 0)} of your assets. Focus on paying down loans, starting with card dues and personal loans.`;
    const t2 =
      em < 6
        ? ` Your savings cover only ${em.toFixed(1)} months of expenses; build this to at least 6 months.`
        : ` Your savings cover ${em.toFixed(1)} months of expenses, a solid emergency buffer.`;
    return {
      hl: ["Combined net worth", short(NW), `Assets ${short(tot)} · Liabilities ${short(L)}`],
      rows: [
        ["Total assets", tot],
        ["Total liabilities", L, "r"],
        [`${pos(a)} net worth (incl. half of joint)`, n1, n1 >= 0 ? "b" : "r"],
        [`${pos(b)} net worth (incl. half of joint)`, n2, n2 >= 0 ? "b" : "r"],
        ["Joint net worth (joint assets − home loan)", J - v.hl],
        ["Financial net worth (excl. property & home loan)", fin, "g"],
        ["Debt-to-asset ratio", pct(ratio * 100, 1)],
        ["Emergency cover from savings", em.toFixed(1) + " months"],
      ],
      verdict: { tone: em < 6 && tone === "good" ? "warn" : tone, text: t1 + t2 },
      donut: [
        ["Savings & FDs", v.c1 + v.c2, COL.blue],
        ["Mutual funds & stocks", v.i1 + v.i2, COL.green],
        ["Retirement funds", v.r1 + v.r2, COL.purple],
        ["Property", v.prop, COL.indigo],
        ["Gold & other", v.gold, COL.orange],
      ],
      bars: {
        title: "Net worth by owner",
        names: ["Net worth"],
        colors: [COL.pink],
        data: [
          { l: a, v: [mx(0, A1 - v.l1)] },
          { l: b, v: [mx(0, A2 - v.l2)] },
          { l: "Joint", v: [mx(0, J - v.hl)] },
        ],
      },
    };
  },

  about:
    "Net worth = everything you own − everything you owe. Joint assets and the joint home loan are split 50:50 in each partner's figure; the bar chart shows individual and joint holdings separately. Financial net worth leaves out your home because you live in it and can't easily spend it. Use current market values, not purchase prices.",
};
