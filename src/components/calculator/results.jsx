/**
 * Result components: <ResultPanel result={...}> renders whatever a calculator's calc() returns.
 *   <Highlight> big green box · <Verdict> tip box · <ResultRows> table · <DonutChart> · <BarChart>
 */
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/lib/icons.jsx";
import { inr, short } from "@/lib/calc-kit.js";
import { cx } from "@/components/ui.jsx";

const show = (x) => (typeof x === "number" ? (isFinite(x) ? inr(x) : "–") : x);

export function ResultPanel({ result: R }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h3 className="mb-5 text-[15px] font-semibold">Your results</h3>
      {R.error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-[13.5px] text-rose-800">
          {R.error}
        </div>
      ) : (
        <>
          <Highlight label={R.hl[0]} value={show(R.hl[1])} sub={R.hl[2]} />
          {R.verdict && <Verdict {...R.verdict} />}
          <ResultRows rows={R.rows} />
          {R.donut?.some((p) => p[1] > 0) && (
            <ChartBox title="Breakdown">
              <DonutChart parts={R.donut} />
            </ChartBox>
          )}
          {R.bars?.data?.length > 0 && (
            <ChartBox title={R.bars.title}>
              <BarChart {...R.bars} />
            </ChartBox>
          )}
        </>
      )}
    </div>
  );
}

export function Highlight({ label, value, sub }) {
  return (
    <div className="relative mb-[18px] overflow-hidden rounded-[14px] bg-gradient-to-br from-brand-500 to-teal-600 px-[22px] py-5 text-white after:absolute after:-top-8 after:-right-8 after:size-[130px] after:rounded-full after:bg-white/[.08]">
      <small className="text-[12.5px] opacity-85">{label}</small>
      <div className="my-1 font-display text-[clamp(26px,3.4vw,34px)] leading-tight font-semibold">
        {value}
      </div>
      {sub && <div className="text-[12.5px] opacity-90">{sub}</div>}
    </div>
  );
}

const TONE = {
  good: "bg-brand-50 text-emerald-900 border-[#c9efdd]",
  warn: "bg-amber-50 text-amber-900 border-amber-200",
  bad: "bg-rose-50 text-rose-900 border-rose-200",
};
export function Verdict({ tone = "good", text }) {
  return (
    <div
      className={cx(
        "mb-[18px] flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[13px]",
        TONE[tone],
      )}
    >
      <Icon name={tone === "good" ? "check" : "alert"} className="mt-0.5 size-4 shrink-0" />
      <span>{text}</span>
    </div>
  );
}

const ROW_COLOR = { g: "text-brand-500", r: "text-rose-600", b: "text-blue-600" };
export function ResultRows({ rows }) {
  return (
    <div className="mb-[18px] overflow-hidden rounded-xl border border-slate-100">
      {rows.map(([label, value, c], i) => (
        <div
          key={i}
          className="flex justify-between gap-3.5 border-b border-slate-100 px-3.5 py-[11px] text-[13.5px] last:border-0 even:bg-[#fcfdfe]"
        >
          <span className="text-muted">{label}</span>
          <b className={cx("text-right font-semibold", ROW_COLOR[c] || "text-ink")}>{show(value)}</b>
        </div>
      ))}
    </div>
  );
}

const ChartBox = ({ title, children }) => (
  <div className="border-t border-slate-100 pt-4">
    <h4 className="mb-3 text-[13px] font-semibold text-body">{title}</h4>
    {children}
  </div>
);

/** parts: [[label, value, colour], ...] */
export function DonutChart({ parts }) {
  const list = parts.filter((p) => p[1] > 0);
  const total = list.reduce((s, p) => s + p[1], 0);
  const R = 52,
    C = 2 * Math.PI * R;
  let off = 0;
  return (
    <div className="mb-3.5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
      <svg width="140" height="140" viewBox="0 0 140 140" className="shrink-0">
        {list.map(([l, v, c]) => {
          const len = (v / total) * C;
          const el = (
            <circle
              key={l}
              r={R}
              cx="70"
              cy="70"
              fill="none"
              stroke={c}
              strokeWidth="22"
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-off}
              transform="rotate(-90 70 70)"
            >
              <title>{`${l}: ${short(v)}`}</title>
            </circle>
          );
          off += len;
          return el;
        })}
      </svg>
      <div className="flex w-full min-w-0 flex-1 flex-col gap-2 text-[12.5px]">
        {list.map(([l, v, c]) => (
          <div key={l} className="grid grid-cols-[10px_1fr_auto] items-center gap-2">
            <i className="size-2.5 rounded-[3px]" style={{ background: c }} />
            <span>{l}</span>
            <b className="text-right font-semibold whitespace-nowrap text-ink">
              {short(v)} · {((v / total) * 100).toFixed(0)}%
            </b>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Measures its own width so the chart (and its text) is drawn at real size */
function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

/**
 * Stacked bar chart. data: [{ l: label, v: [seriesA, seriesB...], t?: targetLineValue }]
 * names/colors: one per series. line: legend label for the dashed target line (uses d.t).
 */
export function BarChart({ title = "", names = [], colors = [], data = [], line }) {
  const [ref, measured] = useWidth();
  const W = Math.max(260, measured || 600);
  const H = W < 420 ? 220 : 250,
    pl = W < 420 ? 58 : 68,
    pb = 30,
    pt = 10;
  const max =
    Math.max(
      ...data.map((d) =>
        Math.max(
          d.v.reduce((s, x) => s + x, 0),
          d.t || 0,
        ),
      ),
    ) || 1;
  const bw = (W - pl - 10) / data.length,
    gap = Math.min(10, bw * 0.28);
  const every = Math.ceil(data.length / Math.max(3, Math.floor((W - pl) / 48)));
  const isTime = /year|time/i.test(title);
  const xLabel = (l) => (typeof l === "number" && isTime ? "Y" + l : l);
  const axis = { fontSize: 12, fontWeight: 600, fill: "#475569" };
  const y = (val) => H - pb - ((H - pt - pb) * val) / max;

  return (
    <div ref={ref}>
      {measured > 0 && (
        <svg
          width={W}
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full overflow-visible"
          role="img"
          aria-label={title}
        >
          {[0, 1, 2, 3, 4].map((i) => {
            const gy = pt + (H - pt - pb) * (1 - i / 4);
            return (
              <g key={i}>
                <line x1={pl} x2={W} y1={gy} y2={gy} stroke="#eef2f6" />
                <text x={pl - 8} y={gy + 4} textAnchor="end" {...axis}>
                  {i ? short((max * i) / 4).replace(".00 ", " ") : "0"}
                </text>
              </g>
            );
          })}
          <line x1={pl} x2={W} y1={H - pb} y2={H - pb} stroke="#cbd5e1" />
          {data.map((d, i) => {
            const x = pl + i * bw + gap / 2,
              w = bw - gap;
            let acc = 0;
            return (
              <g key={i}>
                {d.v.map((val, k) => {
                  const top = y(acc + val),
                    h = Math.max(0, y(acc) - top);
                  acc += val;
                  return (
                    <rect
                      key={k}
                      x={x}
                      y={top}
                      width={w}
                      height={h}
                      rx={k === d.v.length - 1 ? 3 : 0}
                      fill={colors[k]}
                    >
                      <title>{`${typeof d.l === "number" && /year/i.test(title) ? "Year " + d.l : d.l} – ${names[k]}: ${short(val)}`}</title>
                    </rect>
                  );
                })}
                {(i % every === 0 || i === data.length - 1) && (
                  <text x={x + w / 2} y={H - 9} textAnchor="middle" {...axis}>
                    {xLabel(d.l)}
                  </text>
                )}
              </g>
            );
          })}
          {line && (
            <polyline
              points={data.map((d, i) => `${pl + i * bw + bw / 2},${y(d.t || 0)}`).join(" ")}
              fill="none"
              stroke="#f43f5e"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
          )}
        </svg>
      )}
      {(names.length > 1 || line) && (
        <div className="mt-2 flex flex-wrap gap-4 text-[12.5px] font-medium text-body">
          {names.map((n, k) => (
            <span key={n + k} className="flex items-center gap-2">
              <i className="size-2.5 rounded-[3px]" style={{ background: colors[k] }} />
              {n}
            </span>
          ))}
          {line && (
            <span className="flex items-center gap-2">
              <i className="w-3 border-t-2 border-dashed border-rose-500" />
              {line}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
