/**
 * CALCULATOR TOOLKIT
 * -------------------------------------------------------------
 * Everything a calculator file needs: maths helpers, number formatting,
 * input builders and chart helpers. Calculator files import from here:
 *
 *   import { N, S, sipFV, inr, COL } from "../../lib/calc-kit.js";
 *
 * INPUT BUILDERS
 *   N(key, label, unit, min, max, step, default)   number slider + box
 *        unit: MONEY ("₹"), PCT ("%"), YR ("yrs"), MO ("mo") or ""
 *   S(key, label, [[value,label],...], default)    choice: toggle buttons (≤4 short options) or dropdown
 *   T2(key1, key2, label, default1, default2)      two name boxes (couple calculators)
 *   H(label)                                       small heading to group inputs
 *
 * A calculator's calc(v) function returns:
 *   { hl: [label, value, subtext],               big green highlight box
 *     rows: [[label, value, "g"|"r"|"b"], ...],  numbers are shown as ₹ automatically
 *     verdict: { tone: "good"|"warn"|"bad", text },
 *     donut: [[label, value, COL.green], ...],
 *     bars: { title, names:[...], colors:[...], data:[{l, v:[...]}], line?: "label" (uses d.t) },
 *     error: "message" }                          shows an error box instead
 */

/** React already escapes text, so esc() is a no-op kept for compatibility. */
const esc = (x) => String(x);

const pw = Math.pow,
  mx = Math.max,
  mn = Math.min;
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const short = (n) => {
  const a = Math.abs(n),
    s = n < 0 ? "-" : "";
  return a >= 1e7
    ? s + "₹" + (a / 1e7).toFixed(2) + " Cr"
    : a >= 1e5
      ? s + "₹" + (a / 1e5).toFixed(2) + " L"
      : s + inr(a);
};
const pct = (n, d = 2) => (isFinite(n) ? n.toFixed(d) : "–") + "%";
/** future value of monthly SIP (payment at start of month) */
const sipFV = (p, rAnnual, months) => {
  const r = rAnnual / 1200;
  return r ? p * ((pw(1 + r, months) - 1) / r) * (1 + r) : p * months;
};
const emiOf = (L, rAnnual, months) => {
  const r = rAnnual / 1200;
  if (months <= 0) return 0;
  return r ? (L * r * pw(1 + r, months)) / (pw(1 + r, months) - 1) : L / months;
};
const lumpFV = (p, rAnnual, years, perYear = 1) => p * pw(1 + rAnnual / 100 / perYear, years * perYear);
/** loan amortisation: yearly balance + interest/principal split */
function amort(L, rAnnual, months) {
  const e = emiOf(L, rAnnual, months),
    r = rAnnual / 1200;
  let bal = L,
    out = [],
    yi = 0,
    yp = 0;
  for (let m = 1; m <= months; m++) {
    const it = bal * r,
      pr = mn(e - it, bal);
    bal -= pr;
    yi += it;
    yp += pr;
    if (m % 12 === 0 || m === months) {
      out.push({ y: Math.ceil(m / 12), bal: mx(0, bal), i: yi, p: yp });
      yi = yp = 0;
    }
  }
  return out;
}
/** yearly series for a bar chart (max ~25 bars) */
function series(Y, f) {
  Y = Math.max(1, Math.round(Y));
  const step = Math.ceil(Y / 25),
    out = [];
  for (let y = step; y <= Y; y += step) out.push({ l: y, v: f(y) });
  if (out.length && out[out.length - 1].l !== Y) out.push({ l: Y, v: f(Y) });
  return out;
}
/** tax on income using progressive slabs [[upto, ratePct], ...] */
function slabTax(inc, slabs) {
  let t = 0,
    prev = 0;
  for (const [upto, rate] of slabs) {
    if (inc > prev) {
      t += ((mn(inc, upto) - prev) * rate) / 100;
    }
    prev = upto;
  }
  return t;
}
const COL = {
  pink: "#ec4899",
  green: "#10b981",
  slate: "#cbd5e1",
  blue: "#3b82f6",
  purple: "#a855f7",
  orange: "#f59e0b",
  red: "#f43f5e",
  cyan: "#06b6d4",
  indigo: "#6366f1",
};
const loanResult = (L, rate, months, extraRows = []) => {
  const e = emiOf(L, rate, months),
    tot = e * months,
    int = tot - L;
  return {
    hl: ["Monthly EMI", inr(e), `for ${months / 12} years at ${rate}% p.a.`],
    rows: [["Loan amount", L], ["Total interest", int, "r"], ["Total amount payable", tot], ...extraRows],
    donut: [
      ["Principal", L, COL.blue],
      ["Interest", int, COL.orange],
    ],
    bars: {
      title: "Outstanding balance by year",
      names: ["Balance"],
      colors: [COL.blue],
      data: amort(L, rate, months).map((a) => ({ l: a.y, v: [a.bal] })),
    },
  };
};
const growth = (Y, invAt, valAt) => ({
  title: "Growth over time",
  names: ["Invested", "Returns"],
  colors: [COL.slate, COL.green],
  data: series(Y, (y) => {
    const i = invAt(y),
      v = valAt(y);
    return [i, mx(0, v - i)];
  }),
});

/* input builders */
const N = (k, label, unit, min, max, step, val) => ({ k, label, unit, min, max, step, val });
const S = (k, label, options, val) => ({ k, label, type: "select", options, val });
const T2 = (k, k2, label, val, val2) => ({ type: "names", k, k2, label, val, val2 });
const H = (label) => ({ type: "head", label });
/** partner names + grammar helpers for couple calculators */
function duo(v) {
  const a = esc(String(v.n1 || "").trim() || "You"),
    b = esc(String(v.n2 || "").trim() || "Partner");
  return {
    a,
    b,
    pos: (n) => (n === "You" ? "Your" : n + "'s"),
    obj: (n) => (n === "You" ? "you" : n === "Partner" ? "your partner" : n),
  };
}
const ageLine = (a, b, x, y) =>
  a === "You"
    ? `you'll be ${x} and ${b === "Partner" ? "your partner" : b} ${y}`
    : `${a} will be ${x} and ${b === "Partner" ? "their partner" : b} ${y}`;
const ym = (m) => {
  const y = Math.floor(m / 12),
    r = m % 12;
  return (y ? y + (y === 1 ? " yr" : " yrs") : "") + (r ? (y ? " " : "") + r + " mo" : "") || "0 mo";
};
const monthYear = (m) => {
  const d = new Date();
  d.setMonth(d.getMonth() + m);
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
};
/** months for two step-up SIPs + existing corpus to reach a target (max 50 yrs) */
function race(s1, s2, sav, su, rA, target) {
  const rm = rA / 1200;
  let x = sav,
    A = 0,
    B = 0,
    p = s1,
    q = s2,
    inv = 0;
  const yr = [];
  for (let m = 1; m <= 600; m++) {
    if (m > 1 && (m - 1) % 12 === 0) {
      p *= 1 + su / 100;
      q *= 1 + su / 100;
    }
    x *= 1 + rm;
    A = (A + p) * (1 + rm);
    B = (B + q) * (1 + rm);
    inv += p + q;
    if (m % 12 === 0) yr.push([x, A, B]);
    if (x + A + B >= target) {
      if (m % 12) yr.push([x, A, B]);
      return { m, inv, yr, x, A, B };
    }
  }
  return { m: null, inv, yr, x, A, B };
}
const MONEY = "₹",
  PCT = "%",
  YR = "yrs",
  MO = "mo";
/** monthly SIP with yearly step-up: returns final value, total invested, last SIP amount and year-end snapshots */
function stepSIP(p, su, rAnnual, Y) {
  const r = rAnnual / 1200;
  let b = 0,
    inv = 0,
    amt = p;
  const yr = [];
  for (let m = 1; m <= Y * 12; m++) {
    if (m > 1 && (m - 1) % 12 === 0) amt *= 1 + su / 100;
    b = (b + amt) * (1 + r);
    inv += amt;
    if (m % 12 === 0) yr.push({ b, inv });
  }
  return { b, inv, amt, yr };
}

export {
  pw,
  mx,
  mn,
  inr,
  short,
  pct,
  sipFV,
  emiOf,
  lumpFV,
  amort,
  series,
  slabTax,
  COL,
  loanResult,
  growth,
  N,
  S,
  T2,
  H,
  duo,
  ageLine,
  ym,
  monthYear,
  race,
  MONEY,
  PCT,
  YR,
  MO,
  stepSIP,
  esc,
};
