import { Icon } from "@/lib/icons.jsx";
import { Avatars, Container, Logo } from "@/components/ui.jsx";

const COLUMNS = [
  {
    title: "Calculators",
    links: [
      ["SIP Calculator", "#real-sip"],
      ["EMI Calculator", "#emi"],
      ["Tax Calculator", "#income-tax"],
      ["FD Calculator", "#fd"],
      ["Retirement Planner", "#retirement"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Financial Quizzes", "#quizzes"],
      ["Investment Guides", "#"],
      ["Tax Saving Tips", "#"],
      ["Blog", "#"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "#"],
      ["Contact", "#"],
      ["Privacy Policy", "#"],
      ["Terms of Use", "#"],
    ],
  },
];

const TRUST = [
  ["shield", "Bank-grade Security"],
  ["award", "Expert Verified"],
  ["lock", "Data Privacy"],
  ["star", "4.9/5 Rating"],
];

export default function Footer({ wide = false }) {
  return (
    <footer className="border-t-[3px] border-brand-400 bg-navy text-[13px] text-gray-400">
      <Container wide={wide}>
        <div className="flex flex-wrap justify-center gap-4 border-b border-gray-800 py-[22px] sm:gap-10">
          {TRUST.map(([i, t]) => (
            <span
              key={t}
              className="flex items-center gap-2 rounded-full border border-gray-700 px-3.5 py-1.5 text-[12.5px] text-gray-300"
            >
              <Icon name={i} className="text-brand-400" />
              {t}
            </span>
          ))}
        </div>

        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-5 mb-6 text-[12.5px] leading-relaxed">
              Making finance simple for everyone. Learn, plan, and grow your wealth with confidence.
            </p>
            {[
              ["mail", "info@paisamastery.com", "mailto:info@paisamastery.com"],
              ["phone", "+91 99233 51110", "tel:+919923351110"],
              ["pin", "Pune, India"],
            ].map(([i, t, href]) => (
              <div key={t} className="mb-[18px] flex items-center gap-3 text-xs">
                <span className="grid size-[26px] place-items-center rounded-[7px] bg-gray-800 text-xs">
                  <Icon name={i} />
                </span>
                {href ? (
                  <a href={href} className="hover:text-brand-400">
                    {t}
                  </a>
                ) : (
                  t
                )}
              </div>
            ))}
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h5 className="mb-6 flex items-center gap-2 font-display text-sm font-semibold text-white before:size-[5px] before:rounded-full before:bg-brand-400">
                {col.title}
              </h5>
              <ul className="space-y-6 text-xs">
                {col.links.map(([t, href]) => (
                  <li key={t}>
                    <a href={href} className="hover:text-brand-400">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-800 py-[22px] text-xs">
          <span className="flex items-center gap-1">
            © {new Date().getFullYear()} PaisaMastery. Made with{" "}
            <Icon name="heart" className="fill-red-500 stroke-none" /> in India
          </span>
          <span className="flex items-center gap-2.5 text-gray-300">
            <Avatars letters={["A", "B", "C"]} ring="border-navy" size="size-5 text-[8px]" />
            Trusted by 1 Lakh+ users
          </span>
        </div>
        <p className="border-t border-gray-800 pt-3.5 pb-5 text-center text-[11px] leading-[1.7] text-gray-500">
          <b className="text-gray-300">Disclaimer:</b> PaisaMastery provides financial calculators and
          educational content for informational purposes only. Please consult a qualified financial advisor
          before making investment decisions. Mutual fund investments are subject to market risks. Read all
          scheme-related documents carefully.
        </p>
      </Container>
    </footer>
  );
}
