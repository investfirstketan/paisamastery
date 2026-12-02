/**
 * GST Calculator
 * Calculate GST amounts easily
 */
import { N, S, MONEY, COL } from "@/lib/calc-kit.js";

export default {
  id: "gst",
  name: "GST Calculator",
  desc: "Calculate GST amounts easily",
  cat: "tax",
  icon: "badge",
  color: "coral",
  tag: "popular", // "popular" | "new" (optional badge)
  order: 480, // position in the "All calculators" list

  inputs: [
    N("amt", "Amount", MONEY, 1, 100000000, 1, 10000),
    S(
      "rate",
      "GST rate",
      [
        ["5", "5%"],
        ["18", "18%"],
        ["40", "40%"],
        ["3", "3% (gold)"],
        ["0.25", "0.25% (rough diamonds)"],
        ["12", "12% (legacy)"],
        ["28", "28% (legacy)"],
      ],
      "18",
    ),
    S(
      "mode",
      "Amount is",
      [
        ["ex", "Excluding GST (add GST)"],
        ["in", "Including GST (remove GST)"],
      ],
      "ex",
    ),
    S(
      "sup",
      "Supply type",
      [
        ["intra", "Within state (CGST + SGST)"],
        ["inter", "Inter-state (IGST)"],
      ],
      "intra",
    ),
  ],

  calc: (v) => {
    const r = +v.rate / 100,
      base = v.mode === "ex" ? v.amt : v.amt / (1 + r),
      g = base * r,
      tot = base + g,
      fmt2 = (n) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
    return {
      hl: [
        v.mode === "ex" ? "Total amount (incl. GST)" : "Amount before GST",
        fmt2(v.mode === "ex" ? tot : base),
        `GST ${fmt2(g)} at ${v.rate}%`,
      ],
      rows: [
        ["Net amount", fmt2(base)],
        ...(v.sup === "intra"
          ? [
              ["CGST (" + +v.rate / 2 + "%)", fmt2(g / 2)],
              ["SGST (" + +v.rate / 2 + "%)", fmt2(g / 2)],
            ]
          : [["IGST (" + v.rate + "%)", fmt2(g)]]),
        ["Total GST", fmt2(g), "r"],
        ["Gross amount", fmt2(tot), "b"],
      ],
      donut: [
        ["Net amount", base, COL.slate],
        ["GST", g, COL.orange],
      ],
    };
  },

  about:
    "From 22 September 2025, most goods and services fall under 5% or 18%, with 40% for luxury and sin goods; 12% and 28% are kept here for older invoices. Intra-state supplies split GST equally into CGST and SGST.",
};
