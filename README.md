# PaisaMastery website

Free financial calculators and quizzes for Indian investors.
Built with **React + Vite + Tailwind CSS**. Each calculator is one small file, so adding a new one is a single prompt to an AI tool.

---

## 1. Run it on your computer (one-time setup)

1. Install **Node.js** (the "LTS" version) from <https://nodejs.org>.
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open the address it prints (usually <http://localhost:5173>). The page updates live as files change.

---

## 2. Add a new calculator (copy-paste prompt)

Open this folder in an AI coding tool (Claude Code, Cursor, Lovable, Bolt, Windsurf, etc.) and paste the prompt below. Replace the parts in CAPITALS.

```
Add a new calculator to this PaisaMastery project.

Name: CALCULATOR NAME
Category: CATEGORY   (wealth, loan, tax, retirement, savings, insurance, property, business or couple)
What it should do: DESCRIBE WHAT IT CALCULATES AND THE FORMULA IF YOU KNOW IT
Inputs: LIST THE INPUTS WITH SENSIBLE DEFAULTS AND RANGES
Results to show: LIST WHAT THE USER SHOULD SEE

Follow CLAUDE.md. Create ONE file at src/calculators/<category>/<id>.js by copying
src/calculators/_TEMPLATE.js. Use only the helpers in src/lib/calc-kit.js.
Do not edit any other file. Then run `npm run build` to check it works.
```

**Example:**

```
Add a new calculator to this PaisaMastery project.
Name: Gold Investment Calculator
Category: wealth
What it should do: show the future value of a monthly gold SIP and a one-time gold purchase
Inputs: monthly SIP (default ₹5,000), lumpsum (default ₹1,00,000), expected gold return (default 9%), years (default 10)
Results to show: total invested, future value, gains, inflation-adjusted value, a growth chart
```

The new calculator appears automatically in the sidebar, search, its category page and the "All calculators" list. No other file needs changing.

**Doing it by hand:** copy `src/calculators/_TEMPLATE.js` into a category folder, rename it (for example `goal-sip.js`), then edit the id, name, inputs and `calc` function. The comments in the template explain every field.

---

## 3. Other common changes

| I want to… | Edit this file |
|---|---|
| Change a calculator's text, defaults or formula | `src/calculators/<category>/<id>.js` |
| Add or rename a category in the sidebar | `src/data/categories.js` (then make a folder with the same id) |
| Change which calculators show as "Popular" | `POPULAR_TOP` in `src/data/categories.js` |
| Add or edit quiz questions | `src/data/quizzes.js` |
| Change the home page "Why choose us" cards or testimonials | `src/data/home.js` |
| Change home page headlines or sections | `src/components/home/sections.jsx` |
| Change brand colours or fonts | `src/index.css` (the `@theme` block at the top) |
| Change the header links | `src/components/layout/Header.jsx` |
| Change the footer links or contact details | `src/components/layout/Footer.jsx` |
| Add a new icon name | `src/lib/icons.jsx` (icons from <https://lucide.dev/icons>) |

---

## 4. Put it online

```
npm run build
```
This creates a **`dist`** folder. Upload that folder to any web host:

- **Netlify** (easiest): go to <https://app.netlify.com/drop> and drag the `dist` folder onto the page.
- **Vercel / Netlify with GitHub**: push this project to GitHub and import it. Build command `npm run build`, output folder `dist`.
- **Any other host** (Hostinger, GoDaddy, cPanel…): upload the contents of `dist` to your `public_html` folder.

Want everything in **one HTML file** instead? Run `npm run build:single`. The file is in `dist-single/index.html`.

Page links use `#`, for example `yoursite.com/#emi`, `#calculators`, `#cat-loan`, `#quizzes`, `#quiz-tax-planning`. They work on every host without extra setup.

---

## 5. Folder map

```
src/
  calculators/            ← ONE FILE PER CALCULATOR (grouped by category)
    _TEMPLATE.js          ← copy this to make a new one
    wealth/ loan/ tax/ retirement/ savings/ insurance/ property/ business/ couple/
    index.js              ← finds all calculator files automatically (don't edit)
  lib/
    calc-kit.js           ← maths + formatting helpers and input builders used by calculators
    icons.jsx             ← icon names
    tones.js              ← icon tile colours
    router.js             ← page addresses (#emi, #quizzes …)
  data/                   ← categories, quizzes, home page text
  components/             ← reusable building blocks (buttons, cards, inputs, charts, header, footer)
    calculator/           ← sliders, dropdown, toggle buttons, results panel, charts, sidebar
    home/                 ← home page sections
  pages/                  ← home, calculators and quiz pages
  index.css               ← Tailwind theme: colours, fonts, shadows
```

Numbers on the site are for education only; tax rules follow Budget 2025 and need checking after each Budget.
