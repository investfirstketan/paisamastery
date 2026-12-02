/**
 * Calculator categories shown in the left sidebar.
 * - id must match the "cat" field in calculator files (and their folder name).
 * - group: "couple" puts the category in the separate "For couples" section.
 * - icon: a key from src/lib/icons.js
 */
export const CATS = [
  { id: "wealth", name: "Wealth Building", icon: "trend" },
  { id: "loan", name: "Loan & EMI", icon: "card" },
  { id: "tax", name: "Tax Planning", icon: "receipt" },
  { id: "retirement", name: "Retirement Planning", icon: "briefcase" },
  { id: "savings", name: "Savings Schemes", icon: "piggy" },
  { id: "insurance", name: "Insurance", icon: "shield" },
  { id: "property", name: "Real Estate", icon: "home" },
  { id: "business", name: "Business", icon: "store" },
  {
    id: "couple",
    name: "Couple Calculators",
    icon: "couple",
    group: "couple",
    blurb:
      "Plan your money as a team. Combine your investments, track shared goals and see the future you're building together.",
  },
];

/** Calculators shown in the "Popular Calculators" row (in this order). */
export const POPULAR_TOP = ["real-sip", "real-lumpsum", "emi", "home-loan-emi", "income-tax", "retirement"];
