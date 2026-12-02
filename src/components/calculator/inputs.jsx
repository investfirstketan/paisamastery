/**
 * Calculator input components. <InputField> picks the right one from the calculator's inputs list:
 *   N(...)  → <SliderInput>      S(...) → <Segmented> (≤4 short options) or <Dropdown>
 *   T2(...) → <NamesInput>       H(...) → <InputHeading>
 */
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/lib/icons.jsx";
import { MONEY, PCT, short } from "@/lib/calc-kit.js";
import { cx } from "@/components/ui.jsx";

const unitText = (u, n) => (u === MONEY ? short(n) : n + (u === PCT ? "%" : u ? " " + u : ""));

export function InputField({ field, values, onChange }) {
  if (field.type === "head") return <InputHeading label={field.label} />;
  if (field.type === "names") return <NamesInput field={field} values={values} onChange={onChange} />;
  if (field.type === "select") {
    const short = field.options.length <= 4 && field.options.every((o) => o[1].length < 26);
    return short ? (
      <Segmented field={field} value={values[field.k]} onChange={(v) => onChange(field.k, v)} />
    ) : (
      <Dropdown field={field} value={values[field.k]} onChange={(v) => onChange(field.k, v)} />
    );
  }
  return <SliderInput field={field} value={values[field.k]} onChange={(v) => onChange(field.k, v)} />;
}

const Field = ({ label, htmlFor, right, children }) => (
  <div className="mb-[22px]">
    <div className="mb-2.5 flex items-center justify-between gap-2.5">
      <label htmlFor={htmlFor} className="text-[13.5px] font-medium text-body">
        {label}
      </label>
      {right}
    </div>
    {children}
  </div>
);

export function InputHeading({ label }) {
  return (
    <p className="mt-1 mb-4 border-t border-dashed border-line pt-[18px] text-[11.5px] font-semibold tracking-[.09em] text-faint uppercase">
      {label}
    </p>
  );
}

/** Slider + editable number box */
export function SliderInput({ field: f, value, onChange }) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const focused = useRef(false);
  useEffect(() => {
    if (!focused.current) setDraft(String(value));
  }, [value]);
  const pctFill = ((value - f.min) / (f.max - f.min)) * 100;
  const commit = () => {
    focused.current = false;
    let x = parseFloat(draft);
    if (!isFinite(x)) x = f.val;
    x = Math.min(f.max, Math.max(f.min, x));
    setDraft(String(x));
    onChange(x);
  };
  return (
    <Field
      label={f.label}
      htmlFor={id}
      right={
        <div className="flex min-w-[110px] items-center justify-end gap-1 rounded-lg border border-[#c9efdd] bg-brand-50 px-2.5 py-[5px] text-sm font-semibold text-brand-600 focus-within:border-brand-500 focus-within:ring-3 focus-within:ring-brand-400/15">
          {f.unit === MONEY && <span className="text-[12.5px] text-brand-500">₹</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            className="no-spin w-full min-w-10 bg-transparent text-right outline-none"
            value={draft}
            min={f.min}
            max={f.max}
            step={f.step}
            onFocus={() => (focused.current = true)}
            onChange={(e) => {
              setDraft(e.target.value);
              const x = parseFloat(e.target.value);
              if (isFinite(x)) onChange(x);
            }}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          />
          {f.unit && f.unit !== MONEY && (
            <span className="text-[12.5px] whitespace-nowrap text-brand-500">{f.unit}</span>
          )}
        </div>
      }
    >
      <input
        type="range"
        aria-label={f.label}
        className="range"
        min={f.min}
        max={f.max}
        step={f.step}
        value={Math.min(f.max, Math.max(f.min, value))}
        onChange={(e) => onChange(+e.target.value)}
        style={{ background: `linear-gradient(90deg,#10b981 ${pctFill}%,#e5e7eb ${pctFill}%)` }}
      />
      <div className="mt-1.5 flex justify-between text-[11px] text-faint">
        <span>{unitText(f.unit, f.min)}</span>
        <span>{unitText(f.unit, f.max)}</span>
      </div>
    </Field>
  );
}

/** Toggle buttons for 2–4 short choices */
export function Segmented({ field: f, value, onChange }) {
  return (
    <Field label={f.label}>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={f.label}>
        {f.options.map(([v, l]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={value === v}
            onClick={() => onChange(v)}
            className={cx(
              "rounded-lg border px-3 py-[7px] text-[12.5px] transition",
              value === v
                ? "border-brand-500 bg-brand-500 font-semibold text-white"
                : "border-line bg-white text-body hover:border-brand-500",
            )}
          >
            {l}
          </button>
        ))}
      </div>
    </Field>
  );
}

/** Themed dropdown with keyboard support (↑ ↓ Home End Enter Esc) */
export function Dropdown({ field: f, value, onChange }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const root = useRef(null);
  const btn = useRef(null);
  const listRef = useRef(null);
  const curIndex = Math.max(
    0,
    f.options.findIndex((o) => o[0] === value),
  );
  const cur = f.options[curIndex];

  useEffect(() => {
    if (!open) return;
    const close = (e) => !root.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  useEffect(() => {
    if (open) listRef.current?.children[hi]?.scrollIntoView({ block: "nearest" });
  }, [open, hi]);

  const show = () => (setHi(curIndex), setOpen(true));
  const pick = (i) => (onChange(f.options[i][0]), setOpen(false), btn.current?.focus());
  const onKey = (e) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) (e.preventDefault(), show());
      return;
    }
    const last = f.options.length - 1;
    if (e.key === "ArrowDown") (e.preventDefault(), setHi((h) => Math.min(last, h + 1)));
    else if (e.key === "ArrowUp") (e.preventDefault(), setHi((h) => Math.max(0, h - 1)));
    else if (e.key === "Home") (e.preventDefault(), setHi(0));
    else if (e.key === "End") (e.preventDefault(), setHi(last));
    else if (e.key === "Enter" || e.key === " ") (e.preventDefault(), pick(hi));
    else if (e.key === "Escape") (e.preventDefault(), setOpen(false), btn.current?.focus());
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <Field label={<span id={id}>{f.label}</span>}>
      <div ref={root} className="relative" onKeyDown={onKey}>
        <button
          ref={btn}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={id}
          onClick={() => (open ? setOpen(false) : show())}
          className={cx(
            "flex min-h-[46px] w-full items-center justify-between gap-3 rounded-[10px] border bg-white py-2 pr-2 pl-3.5 text-left text-sm font-medium text-ink transition outline-none",
            open
              ? "border-brand-500 ring-3 ring-brand-400/15"
              : "border-line hover:border-brand-200 hover:bg-[#fcfffd] focus-visible:border-brand-500 focus-visible:ring-3 focus-visible:ring-brand-400/15",
          )}
        >
          <span className="truncate">{cur[1]}</span>
          <span
            className={cx(
              "grid size-[30px] shrink-0 place-items-center rounded-lg text-[15px] text-brand-500 transition",
              open ? "rotate-180 bg-brand-100" : "bg-brand-50",
            )}
          >
            <Icon name="chev" className="size-[1em] rotate-90" />
          </span>
        </button>
        {open && (
          <ul
            ref={listRef}
            role="listbox"
            aria-labelledby={id}
            className="absolute inset-x-0 top-[calc(100%+6px)] z-40 max-h-[300px] animate-pop-in space-y-0.5 overflow-y-auto rounded-xl border border-line bg-white p-1.5 shadow-pop"
          >
            {f.options.map(([v, l], i) => (
              <li
                key={v}
                role="option"
                aria-selected={v === cur[0]}
                onMouseMove={() => hi !== i && setHi(i)}
                onClick={() => pick(i)}
                className={cx(
                  "flex cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3 py-2.5 text-[13.5px] transition-colors",
                  v === cur[0]
                    ? "bg-brand-50 font-semibold text-brand-600"
                    : i === hi
                      ? "bg-slate-100 text-ink"
                      : "text-body",
                )}
              >
                <span>{l}</span>
                <Icon
                  name="tick"
                  className={cx(
                    "size-[15px] shrink-0 text-brand-500",
                    v === cur[0] ? "opacity-100" : "opacity-0",
                  )}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Field>
  );
}

/** Two name boxes joined by a heart (couple calculators) */
export function NamesInput({ field: f, values, onChange }) {
  const box = (k, ph) => (
    <label className="flex min-w-0 flex-1 items-center gap-2 rounded-[9px] border border-line bg-white px-3 py-[9px] text-faint transition focus-within:border-brand-500 focus-within:ring-3 focus-within:ring-brand-400/15">
      <Icon name="user" />
      <input
        type="text"
        maxLength={20}
        placeholder={ph}
        aria-label={ph}
        value={values[k] ?? ""}
        onChange={(e) => onChange(k, e.target.value)}
        className="w-full min-w-0 bg-transparent text-sm text-ink outline-none"
      />
    </label>
  );
  return (
    <Field label={f.label}>
      <div className="flex items-center gap-2.5">
        {box(f.k, f.val)}
        <Icon name="heart" className="shrink-0 fill-pink-500 stroke-none text-base" />
        {box(f.k2, f.val2)}
      </div>
    </Field>
  );
}
