/**
 * Calculator pages:
 *   <CalculatorsLayout> sidebar + content area
 *   <CalculatorListPage> all / category / search results   (#calculators, #cat-loan)
 *   <CalculatorPage>     one calculator                      (#emi, #couple-sip ...)
 */
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/lib/icons.jsx";
import { CATS, POPULAR_TOP } from "@/data/categories.js";
import { CALCS, byId } from "@/calculators/index.js";
import { Badge, IconTile, Pill } from "@/components/ui.jsx";
import Sidebar from "@/components/calculator/Sidebar.jsx";
import { CalculatorGrid } from "@/components/calculator/CalculatorCard.jsx";
import { InputField } from "@/components/calculator/inputs.jsx";
import { ResultPanel } from "@/components/calculator/results.jsx";
import { navigate } from "@/lib/router.js";

export function CalculatorsLayout({ activeCat, query, setQuery, children }) {
  const select = (cat) => {
    setQuery("");
    navigate(cat === "all" ? "calculators" : "cat-" + cat);
  };
  const onQuery = (q) => {
    setQuery(q);
    if (!/^(calculators|cat-)/.test(window.location.hash.slice(1)) || activeCat !== "all")
      navigate("calculators", { replace: true });
  };
  return (
    <div className="grid min-h-[calc(100vh-62px)] grid-cols-[minmax(0,1fr)] bg-canvas md:grid-cols-[280px_minmax(0,1fr)] min-[1100px]:grid-cols-[316px_minmax(0,1fr)]">
      <Sidebar activeCat={activeCat} query={query} onQuery={onQuery} onSelect={select} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

const SectionTitle = ({ icon, iconClass, children, count }) => (
  <div className="mt-2 mb-[18px] flex items-center gap-2.5 font-display text-base font-semibold text-ink">
    <span className={`grid size-7 place-items-center rounded-lg text-sm ${iconClass}`}>
      <Icon name={icon} />
    </span>
    {children}
    {count != null && <small className="font-sans text-[13px] font-normal text-faint">({count})</small>}
  </div>
);

export function CalculatorListPage({ cat = "all", query = "" }) {
  const catObj = CATS.find((c) => c.id === cat);
  const q = query.trim().toLowerCase();
  const list = CALCS.filter(
    (c) => (cat === "all" || c.cat === cat) && (!q || `${c.name} ${c.desc}`.toLowerCase().includes(q)),
  );
  const showPopular = cat === "all" && !q;
  useEffect(() => {
    document.title = `${catObj ? catObj.name + " " : ""}Financial Calculators - PaisaMastery`;
  }, [catObj]);

  return (
    <>
      <div className="border-b border-[#e3f5ec] bg-[radial-gradient(ellipse_at_90%_100%,#dcf7ea_0,transparent_55%),linear-gradient(120deg,#f0fdf6,#f8fffb_60%,#effbf5)] px-4 py-10 sm:px-[clamp(20px,3vw,48px)]">
        <Pill icon="sparkles">{CALCS.length}+ Free Calculators</Pill>
        <h1 className="mt-3.5 mb-2.5 text-[clamp(28px,3.5vw,34px)] font-semibold">
          {catObj ? catObj.name.replace(/ Calculators$/, "") : "Financial"}{" "}
          <span className="text-brand-500">Calculators</span>
        </h1>
        <p className="max-w-[520px] text-[15px]">
          {catObj?.blurb ||
            "Powerful tools to help you plan investments, loans, taxes, and more. All calculators are free and work instantly."}
        </p>
      </div>
      <div className="px-4 pt-8 pb-16 sm:px-[clamp(20px,3vw,48px)]">
        {showPopular && (
          <>
            <SectionTitle icon="trend" iconClass="bg-emerald-100 text-emerald-600">
              Popular Calculators
            </SectionTitle>
            <CalculatorGrid calcs={POPULAR_TOP.map((id) => byId[id]).filter(Boolean)} className="mb-10" />
          </>
        )}
        <SectionTitle icon="sparkles" iconClass="bg-slate-100 text-muted" count={list.length}>
          {q ? `Results for “${query}”` : catObj ? catObj.name : "All Calculators"}
        </SectionTitle>
        {list.length ? (
          <CalculatorGrid calcs={list} />
        ) : (
          <p className="py-16 text-center text-muted">No calculators match your search.</p>
        )}
      </div>
    </>
  );
}

const defaults = (calc) =>
  Object.fromEntries(
    calc.inputs.flatMap((f) => [...(f.k ? [[f.k, f.val]] : []), ...(f.k2 ? [[f.k2, f.val2]] : [])]),
  );

export function CalculatorPage({ calc }) {
  const [values, setValues] = useState(() => defaults(calc));
  const result = useMemo(() => {
    try {
      return calc.calc({ ...values });
    } catch (e) {
      console.error(e);
      return { error: "Something went wrong with these inputs. Please adjust and try again." };
    }
  }, [calc, values]);
  const cat = CATS.find((c) => c.id === calc.cat) || { id: calc.cat, name: calc.cat, icon: "calc" };
  const related = (
    calc.related
      ? calc.related.map((id) => byId[id])
      : CALCS.filter((c) => c.cat === calc.cat && c.id !== calc.id)
  )
    .filter(Boolean)
    .slice(0, 3);
  useEffect(() => {
    document.title = `${calc.name} - PaisaMastery`;
  }, [calc]);
  const set = (k, v) => setValues((s) => ({ ...s, [k]: v }));

  return (
    <div className="px-4 pt-8 pb-16 sm:px-[clamp(20px,3vw,48px)]">
      <nav className="mb-[18px] flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
        <a href="#calculators" className="hover:text-brand-500" aria-label="Back to calculators">
          <Icon name="back" />
        </a>
        <a href="#calculators" className="hover:text-brand-500">
          Calculators
        </a>
        <Icon name="chev" />
        <a href={`#cat-${cat.id}`} className="hover:text-brand-500">
          {cat.name}
        </a>
        <Icon name="chev" />
        <span className="text-ink">{calc.name}</span>
      </nav>

      <div className="mb-[26px] flex items-start gap-4">
        <IconTile icon={calc.icon} color={calc.color} size="lg" />
        <div>
          <h1 className="flex flex-wrap items-center gap-2.5 text-[clamp(24px,3vw,30px)] font-semibold">
            {calc.name} <Badge tag={calc.tag} className="text-[11px]" />
          </h1>
          <p className="mt-1 text-[14.5px] text-muted">{calc.desc}</p>
        </div>
      </div>

      <div className="grid items-start gap-5 min-[1100px]:grid-cols-[1fr_1.05fr]">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold">Enter your details</h3>
            <button
              onClick={() => setValues(defaults(calc))}
              className="flex items-center gap-1.5 text-[12.5px] text-muted hover:text-brand-500"
            >
              <Icon name="refresh" /> Reset
            </button>
          </div>
          {calc.inputs.map((f, i) => (
            <InputField key={f.k || "h" + i} field={f} values={values} onChange={set} />
          ))}
        </div>
        <ResultPanel result={result} />
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-white px-6 py-5 text-[13.5px]">
        <h3 className="mb-2 flex items-center gap-2 text-[14.5px] font-semibold">
          <Icon name="info" className="text-brand-500" /> How it's calculated
        </h3>
        <p>{calc.about}</p>
        <p className="mt-2 text-xs text-muted">
          Results are estimates for educational purposes and don't account for every rule or charge. Please
          verify with a qualified advisor before making decisions.
        </p>
      </div>

      {related.length > 0 && (
        <div className="mt-[34px]">
          <SectionTitle icon={cat.icon} iconClass="bg-slate-100 text-muted">
            {calc.related ? "You may also like" : `More ${cat.name} calculators`}
          </SectionTitle>
          <CalculatorGrid calcs={related} />
        </div>
      )}
    </div>
  );
}
