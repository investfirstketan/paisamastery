/**
 * Left navigation on calculator pages: search, "All calculators", couple section, categories.
 * On phones it turns into a search box + scrollable rows of category chips.
 */
import { Icon } from "@/lib/icons.jsx";
import { CATS } from "@/data/categories.js";
import { CALCS } from "@/calculators/index.js";
import { cx } from "@/components/ui.jsx";

const count = (id) => CALCS.filter((c) => c.cat === id).length;

function CatButton({ cat, active, onSelect, couple }) {
  return (
    <button
      onClick={() => onSelect(cat.id)}
      className={cx(
        "flex shrink-0 items-center gap-3 rounded-xl text-left whitespace-nowrap transition md:w-full",
        "border border-line px-2.5 py-[7px] text-sm md:mb-1.5 md:border-0 md:px-3 md:py-[11px] md:text-[15px] max-[1100px]:md:text-sm",
        active
          ? couple
            ? "bg-pink-50 font-semibold text-pink-700"
            : "bg-brand-50 font-semibold text-brand-600"
          : "text-body hover:bg-canvas",
      )}
    >
      <span
        className={cx(
          "hidden size-10 shrink-0 place-items-center rounded-[10px] text-lg md:grid",
          couple
            ? "bg-pink-100 text-pink-600"
            : active
              ? "bg-brand-100 text-brand-500"
              : "bg-slate-100 text-muted",
        )}
      >
        <Icon name={cat.icon} />
      </span>
      {cat.name}
      <span
        className={cx(
          "ml-auto rounded-full px-[9px] py-0.5 text-xs font-semibold",
          active
            ? couple
              ? "bg-pink-100 text-pink-700"
              : "bg-brand-100 text-brand-600"
            : "bg-slate-100 text-muted",
        )}
      >
        {count(cat.id)}
      </span>
      <Icon name="chev" className="-ml-1 hidden text-[15px] text-faint md:block" />
    </button>
  );
}

const Sep = () => <div className="-mx-[18px] my-[18px] hidden h-px bg-line md:block" />;
const Label = ({ children }) => (
  <p className="mx-3 mt-2 mb-3.5 hidden text-xs font-semibold tracking-[.1em] text-faint md:block">
    {children}
  </p>
);

export default function Sidebar({ activeCat, query, onQuery, onSelect }) {
  const couple = CATS.filter((c) => c.group === "couple");
  const normal = CATS.filter((c) => !c.group);
  return (
    <aside className="min-w-0 border-b border-line bg-white px-4 py-3 md:sticky md:top-[62px] md:h-[calc(100vh-62px)] md:overflow-y-auto md:border-r md:border-b-0 md:px-[18px] md:pt-5 md:pb-8">
      <label className="flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-[13px] text-[17px] text-faint focus-within:border-brand-500 focus-within:ring-3 focus-within:ring-brand-400/15">
        <Icon name="search" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search calculators..."
          className="w-full bg-transparent text-[15px] text-ink outline-none"
        />
      </label>
      <Sep />
      <button
        onClick={() => onSelect("all")}
        className={cx(
          "mt-2.5 flex w-full items-center gap-3 rounded-xl px-3 py-3.5 text-left font-medium transition md:mt-0 md:text-[16.5px]",
          activeCat === "all" ? "bg-brand-50 font-semibold text-brand-600" : "text-body hover:bg-canvas",
        )}
      >
        <span
          className={cx(
            "grid size-10 place-items-center rounded-[10px] text-lg",
            activeCat === "all" ? "bg-brand-100 text-brand-500" : "bg-slate-100 text-muted",
          )}
        >
          <Icon name="sparkles" />
        </span>
        All Calculators
        <span
          className={cx(
            "ml-auto rounded-full px-[9px] py-0.5 text-xs font-semibold",
            activeCat === "all" ? "bg-brand-100 text-brand-600" : "bg-slate-100 text-muted",
          )}
        >
          {CALCS.length}
        </span>
      </button>
      <Sep />
      <Label>FOR COUPLES</Label>
      <div className="flex gap-1.5 overflow-x-auto pb-1 md:block md:overflow-visible md:pb-0">
        {couple.map((c) => (
          <CatButton key={c.id} cat={c} couple active={activeCat === c.id} onSelect={onSelect} />
        ))}
      </div>
      <Sep />
      <Label>CATEGORIES</Label>
      <div className="mt-1.5 flex gap-1.5 overflow-x-auto pb-1 md:mt-0 md:block md:overflow-visible md:pb-0">
        {normal.map((c) => (
          <CatButton key={c.id} cat={c} active={activeCat === c.id} onSelect={onSelect} />
        ))}
      </div>
    </aside>
  );
}
