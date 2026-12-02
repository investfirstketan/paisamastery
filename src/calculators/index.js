/**
 * CALCULATOR REGISTRY — you never need to edit this file.
 *
 * Every file in  src/calculators/<category>/<id>.js  is picked up automatically
 * and appears in the sidebar, search, category pages and "All calculators".
 * Files starting with "_" (like _TEMPLATE.js) are ignored.
 */
import { CATS } from "../data/categories.js";

const modules = import.meta.glob("./*/*.js", { eager: true });

export const CALCS = Object.entries(modules)
  .filter(([path]) => !path.split("/").pop().startsWith("_"))
  .map(([path, mod]) => ({ ...mod.default, __file: path }))
  .filter((c) => c && c.id)
  .sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999) || a.name.localeCompare(b.name));

export const byId = Object.fromEntries(CALCS.map((c) => [c.id, c]));

// Friendly warnings in the browser console while developing
if (import.meta.env.DEV) {
  const seen = new Set();
  for (const c of CALCS) {
    if (seen.has(c.id)) console.warn(`[calculators] Duplicate id "${c.id}" in ${c.__file}`);
    seen.add(c.id);
    if (!CATS.some((k) => k.id === c.cat))
      console.warn(`[calculators] "${c.id}" uses unknown category "${c.cat}"`);
    if (typeof c.calc !== "function") console.warn(`[calculators] "${c.id}" has no calc() function`);
  }
}
