/**
 * TDS Calculator
 * Calculate tax deducted at source
 */
import { N, S, MONEY, COL, mx, inr } from "@/lib/calc-kit.js";

export default {
  id: "tds",
  name: "TDS Calculator",
  desc: "Calculate tax deducted at source",
  cat: "tax",
  icon: "percent",
  color: "purple",
  order: 200, // position in the "All calculators" list

  inputs: [
    S(
      "sec",
      "Nature of payment",
      [
        ["10|j", "194J – Professional fees (10%)"],
        ["2|jt", "194J – Technical services (2%)"],
        ["1|c", "194C – Contractor: individual/HUF (1%)"],
        ["2|c", "194C – Contractor: others (2%)"],
        ["10|i", "194I – Rent: land/building (10%)"],
        ["2|im", "194I – Rent: plant/machinery (2%)"],
        ["2|h", "194H – Commission/brokerage (2%)"],
        ["10|a", "194A – Interest (10%)"],
        ["2|ib", "194-IB – Rent by individuals (2%)"],
      ],
      "10|j",
    ),
    N("amt", "Payment amount", MONEY, 1000, 10000000, 1000, 100000),
    S(
      "pan",
      "PAN furnished?",
      [
        ["1", "Yes"],
        ["0", "No"],
      ],
      "1",
    ),
  ],

  calc: (v) => {
    let rate = parseFloat(v.sec);
    if (v.pan === "0") rate = mx(rate, 20);
    const t = (v.amt * rate) / 100;
    return {
      hl: ["TDS to be deducted", inr(t), `at ${rate}%`],
      rows: [
        ["Payment amount", v.amt],
        ["TDS rate", rate + "%"],
        ["TDS amount", t, "r"],
        ["Net amount payable", v.amt - t, "g"],
      ],
      donut: [
        ["Net payment", v.amt - t, COL.green],
        ["TDS", t, COL.purple],
      ],
      verdict:
        v.pan === "0"
          ? {
              tone: "warn",
              text: "Without PAN, TDS is deducted at the higher of the normal rate or 20% (Section 206AA).",
            }
          : null,
    };
  },

  about:
    "TDS applies only once payments cross the threshold for each section. Thresholds and rates change with each Budget — confirm before filing.",
};
