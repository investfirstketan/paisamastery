/**
 * Home Down Payment SIP
 * Plan SIP for home down payment
 */
import { N, MONEY, PCT, YR, COL, pw, mx, mn, inr, short, sipFV, lumpFV } from "@/lib/calc-kit.js";

export default {
  id: "home-down-payment",
  name: "Home Down Payment SIP",
  desc: "Plan SIP for home down payment",
  cat: "wealth",
  icon: "home",
  color: "indigo",
  tag: "new", // "popular" | "new" (optional badge)
  order: 350, // position in the "All calculators" list

  inputs: [
    N("price", "Home price today", MONEY, 1000000, 100000000, 100000, 8000000),
    N("dp", "Down payment", PCT, 10, 50, 1, 20),
    N("y", "Buy in", YR, 1, 15, 1, 5),
    N("ap", "Property price growth", PCT, 0, 12, 0.5, 6),
    N("r", "Expected return (p.a.)", PCT, 4, 15, 0.5, 10),
    N("sav", "Already saved", MONEY, 0, 50000000, 10000, 300000),
  ],

  calc: (v) => {
    const fp = v.price * pw(1 + v.ap / 100, v.y),
      need = (fp * v.dp) / 100,
      fs = lumpFV(v.sav, v.r, v.y),
      gap = mx(0, need - fs),
      sip = gap / sipFV(1, v.r, v.y * 12);
    return {
      hl: ["Monthly SIP needed", inr(sip), `Down payment target ${short(need)}`],
      rows: [
        ["Expected home price", fp],
        ["Down payment needed (" + v.dp + "%)", need],
        ["Existing savings will grow to", fs, "g"],
        ["Gap", gap, "r"],
        ["Add ~8–10% for stamp duty & registration", fp * 0.08],
      ],
      donut: [
        ["Existing savings", mn(fs, need), COL.green],
        ["SIP", gap, COL.indigo],
      ],
    };
  },

  about:
    "Home price is grown at the expected appreciation rate; the SIP fills whatever existing savings won't cover.",
};
