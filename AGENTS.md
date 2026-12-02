# Instructions for AI assistants working on PaisaMastery

The owner is not a programmer. They add features by prompting you. Keep every change small, safe and in the existing style.

## Stack
React 18 + Vite + Tailwind CSS v4 (CSS-first config in `src/index.css`), Lucide icons, no other UI libraries.
Hash routing via `src/lib/router.js` (`#emi`, `#calculators`, `#cat-loan`, `#quizzes`, `#quiz-<id>`, `#home`). Do not add react-router.
Import alias: `@/` = `src/`.

## Adding a calculator (most common request)
1. Create exactly ONE file: `src/calculators/<category>/<id>.js`, starting from `src/calculators/_TEMPLATE.js`.
   - `id`: unique, lowercase-with-dashes (becomes the URL `#<id>`). Check that no other file uses it.
   - `cat`: must equal the folder name and an id in `src/data/categories.js`.
   - `icon`: a key in `src/lib/icons.jsx`. If a new icon is needed, add it there (import from lucide-react).
   - `color`: green | blue | purple | red | cyan | orange | indigo | coral | pink
   - `tag`: "new" for new calculators. `order`: higher than existing ones, unless asked otherwise.
2. Inputs: use only the builders from `@/lib/calc-kit.js`: `N()` sliders, `S()` choices, `T2()` partner names, `H()` headings.
3. `calc(v)` must be a pure function returning `{ hl, rows, verdict?, donut?, bars?, error? }` (see the top of `calc-kit.js`).
   Reuse the helpers (`sipFV`, `emiOf`, `lumpFV`, `stepSIP`, `amort`, `series`, `growth`, `loanResult`, `inr`, `short`, `pct`, `duo` …).
   Return `{ error: "…" }` for impossible inputs instead of NaN or Infinity.
4. Write a plain-English `about` explaining the formula and any assumptions (tax year, limits).
5. Do NOT edit `src/calculators/index.js`, the pages or the components to register it. Registration is automatic.
6. Run `npm run build`. Then open `#<id>` with `npm run dev` and check that the numbers are sensible, the slider extremes show no NaN, and the layout works on mobile.

## Style rules
- Use Tailwind utility classes and the theme tokens: `brand-*`, `ink`, `body`, `muted`, `faint`, `line`, `canvas`, `navy`,
  `font-display`, `shadow-soft`, `shadow-pop`, `shadow-brand`. Keep the existing look: white cards, 14–16px radius, green brand.
- Reuse components from `src/components/ui.jsx` (Button, Pill, Badge, IconTile, Container, SectionHeading, Reveal, CountUp)
  and `src/components/calculator/*` before creating new ones.
- Every layout must work from 360px phones to wide desktops, with no horizontal scrolling.
- Money: Indian format via `inr()` (₹12,34,567) and `short()` (₹12.35 L, ₹1.20 Cr).
- Indian finance rules (tax slabs, limits) must be current; mention the assumption in `about`.

## Other content
- Quizzes: `src/data/quizzes.js` ([question, [4 options], correctIndex, explanation]).
- Categories / popular list: `src/data/categories.js`. Home text: `src/data/home.js`, `src/components/home/sections.jsx`.
