import { Icon } from "@/lib/icons.jsx";
import { Badge, IconTile } from "@/components/ui.jsx";

/** Card linking to a calculator page. Used in lists, related calculators and search results. */
export default function CalculatorCard({ calc }) {
  return (
    <a
      href={`#${calc.id}`}
      className="group relative flex flex-col rounded-[14px] border border-[#eef0f3] bg-white px-[18px] pt-5 pb-[18px] transition duration-200 hover:-translate-y-[3px] hover:border-slate-200 hover:shadow-soft"
    >
      <Badge tag={calc.tag} className="absolute top-2.5 right-2.5" />
      <IconTile icon={calc.icon} color={calc.color} className="mt-2 mb-4" />
      <h3 className="mb-1.5 text-[14.5px] font-semibold">{calc.name}</h3>
      <p className="flex-1 text-[12.5px] text-muted">{calc.desc}</p>
      <span className="mt-3.5 flex items-center gap-1.5 text-[12.5px] text-faint transition-all group-hover:gap-2.5 group-hover:text-brand-500">
        Open Calculator <Icon name="arrow" />
      </span>
    </a>
  );
}

/** Responsive grid of calculator cards */
export function CalculatorGrid({ calcs, className = "" }) {
  return (
    <div
      className={`grid grid-cols-1 gap-[18px] sm:grid-cols-[repeat(auto-fill,minmax(290px,1fr))] ${className}`}
    >
      {calcs.map((c) => (
        <CalculatorCard key={c.id} calc={c} />
      ))}
    </div>
  );
}
