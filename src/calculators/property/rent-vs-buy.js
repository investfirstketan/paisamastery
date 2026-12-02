/**
 * Rent vs Buy Calculator
 * Should you rent or buy a home?
 */
import { N, MONEY, PCT, YR, COL, pw, mx, short, emiOf } from "@/lib/calc-kit.js";

export default {
  id: "rent-vs-buy",
  name: "Rent vs Buy Calculator",
  desc: "Should you rent or buy a home?",
  cat: "property",
  icon: "home",
  color: "indigo",
  order: 320, // position in the "All calculators" list

  inputs: [
    N("price", "Property price", MONEY, 1000000, 100000000, 100000, 8000000),
    N("dp", "Down payment", PCT, 10, 90, 1, 20),
    N("lr", "Home loan rate", PCT, 5, 14, 0.05, 8.5),
    N("ly", "Loan tenure", YR, 5, 30, 1, 20),
    N("rent", "Monthly rent for similar home", MONEY, 2000, 500000, 500, 25000),
    N("ri", "Annual rent increase", PCT, 0, 15, 0.5, 5),
    N("ap", "Property appreciation (p.a.)", PCT, 0, 15, 0.5, 5),
    N("ir", "Investment return (p.a.)", PCT, 3, 18, 0.5, 10),
    N("h", "Comparison period", YR, 3, 30, 1, 15),
  ],

  calc: (v) => {
    const L = v.price * (1 - v.dp / 100),
      n = v.ly * 12,
      e = emiOf(L, v.lr, n),
      lr = v.lr / 1200,
      ir = v.ir / 1200;
    let bal = L,
      rent = v.rent,
      rInv = (v.price * v.dp) / 100,
      bInv = 0;
    const pts = [];
    for (let m = 1; m <= v.h * 12; m++) {
      const out = m <= n ? e : 0;
      if (bal > 0) {
        const it = bal * lr;
        bal = mx(0, bal - (e - it));
      }
      const d = out - rent;
      rInv *= 1 + ir;
      bInv *= 1 + ir;
      if (d > 0) rInv += d;
      else bInv += -d;
      if (m % 12 === 0) {
        rent *= 1 + v.ri / 100;
        pts.push(m);
      }
    }
    const home = v.price * pw(1 + v.ap / 100, v.h),
      buyW = home - bal + bInv,
      rentW = rInv,
      buy = buyW >= rentW;
    return {
      hl: [
        buy ? "Buying builds more wealth" : "Renting builds more wealth",
        short(Math.abs(buyW - rentW)),
        `difference after ${v.h} years`,
      ],
      rows: [
        ["Monthly EMI", e],
        ["Starting rent", v.rent],
        ["Home value after " + v.h + " yrs", home],
        ["Loan outstanding", bal, "r"],
        ["Net worth if you buy", buyW, "b"],
        ["Net worth if you rent & invest", rentW, "b"],
      ],
      verdict: {
        tone: buy ? "good" : "warn",
        text: buy
          ? "Buying comes out ahead under these assumptions."
          : "Renting and investing the difference comes out ahead under these assumptions.",
      },
      donut: [
        ["Buy", mx(0, buyW), COL.indigo],
        ["Rent", mx(0, rentW), COL.green],
      ],
    };
  },

  about:
    "The renter invests the down payment plus any month the EMI exceeds rent; the buyer invests any month rent exceeds the EMI. Excludes stamp duty, maintenance and tax benefits.",
};
