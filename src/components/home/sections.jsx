/**
 * Home page sections, top to bottom:
 *   <Hero> <Stats> <HowItWorks> <CalculatorsShowcase> <WhyChooseUs> <Testimonials> <CallToAction>
 * Text for "Why choose us" and testimonials lives in src/data/home.js
 */
import { Icon } from "@/lib/icons.jsx";
import { WHY, TESTIMONIALS } from "@/data/home.js";
import {
  Avatars,
  Button,
  Container,
  CountUp,
  IconTile,
  Pill,
  Reveal,
  SectionHeading,
  Stars,
  cx,
} from "@/components/ui.jsx";

/* ───────────── HERO ───────────── */
const FLOATS = [
  ["trend", "green", "₹10L+", "Saved by users", "top-[100px] left-[6%]", "0s"],
  ["shield", "orange", "100% Secure", "Your data is safe", "top-[150px] right-[10%]", "1s"],
  ["calc", "blue", "7+ Tools", "Free calculators", "top-[455px] left-[9%]", "2s"],
  ["piggy", "purple", "Smart Savings", "Plan your future", "top-[480px] right-[8%]", "1.5s"],
];

export function Hero() {
  return (
    <section className="relative -mt-[74px] overflow-hidden bg-[radial-gradient(ellipse_at_20%_20%,#e6faf1_0,transparent_55%),radial-gradient(ellipse_at_85%_60%,#e3f8f3_0,transparent_50%),linear-gradient(#f3fcf8,#fff)] pt-[140px] pb-[50px] text-center">
      {FLOATS.map(([icon, color, title, sub, pos, delay]) => (
        <div
          key={title}
          className={cx(
            "absolute hidden animate-bob items-center gap-3 rounded-xl bg-white px-4 py-3 text-left shadow-[0_10px_30px_-8px_rgba(15,23,42,.15)] min-[1100px]:flex",
            pos,
          )}
          style={{ animationDelay: delay }}
        >
          <IconTile icon={icon} color={color} className="!size-[34px] !rounded-[9px] !text-[17px]" />
          <div>
            <b className="block font-display text-sm font-medium text-ink">{title}</b>
            <small className="text-[11px] text-muted">{sub}</small>
          </div>
        </div>
      ))}
      <Container>
        <Pill icon="check" variant="outline">
          100% Free Financial Tools
        </Pill>
        <h1 className="mt-7 mb-6 text-[clamp(40px,6vw,64px)] leading-[1.1] font-semibold">
          Learn to Manage
          <br />
          <span className="text-brand-500">Your Money</span> Better
        </h1>
        <p className="mx-auto max-w-[540px] text-[17px] text-muted">
          Simple calculators and quizzes to help you understand investments, taxes, and savings. Perfect for
          beginners and experienced investors alike.
        </p>
        <div className="mt-10 mb-6 flex flex-wrap justify-center gap-3.5">
          <Button href="#guidance" icon="sparkles">
            Get Personalized Guidance
          </Button>
          <Button href="#calculators" variant="outline" iconRight="arrow">
            Try Calculators
          </Button>
        </div>
        <a
          href="#quizzes"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-500 transition-all hover:gap-2.5"
        >
          Or take a financial quiz <Icon name="arrow" />
        </a>
        <div className="mt-[50px] flex flex-wrap justify-center gap-4 sm:gap-7">
          <TrustChip>
            <Stars />
            4.9/5 Rating
          </TrustChip>
          <TrustChip>
            <Avatars />1 Lakh+ Users
          </TrustChip>
          <TrustChip>
            <Icon name="shield" className="text-brand-500" />
            Bank-grade Security
          </TrustChip>
        </div>
      </Container>
    </section>
  );
}
const TrustChip = ({ children }) => (
  <span className="flex items-center gap-2.5 rounded-full border border-line bg-white px-3.5 py-[7px] text-[13px] text-body">
    {children}
  </span>
);

/* ───────────── STATS ───────────── */
const STATS = [
  ["calc", "green", 25, "+", "Calculators", "SIP, EMI, Tax & more", "after:bg-emerald-50"],
  ["brain", "blue", 50, "+", "Quizzes", "Test your knowledge", "after:bg-blue-50"],
  ["users", "purple", 100, "K+", "Users", "Targeting", "after:bg-purple-50"],
  [
    "trend",
    "orange",
    500,
    "Cr+",
    "Wealth",
    "In the Process of Calculation",
    "after:bg-amber-50 border-amber-200",
  ],
];

export function Stats() {
  return (
    <div className="border-t border-[#dff3ea] bg-gradient-to-b from-[#effcf6] to-[#e8f8f0] py-[70px]">
      <Container>
        <p className="mb-10 flex items-center justify-center gap-2 text-xs font-semibold tracking-[.08em] text-body uppercase">
          <Icon name="shield" className="text-brand-500" />
          Trusted by thousands across India
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([icon, color, n, suffix, title, sub, extra]) => (
            <Reveal
              key={title}
              className={cx(
                "relative overflow-hidden rounded-2xl border border-line bg-white px-5 py-7 text-center transition duration-250 after:absolute after:-top-[30px] after:-right-[30px] after:size-[95px] after:rounded-full after:opacity-70 hover:-translate-y-1 hover:shadow-soft",
                extra,
              )}
            >
              <IconTile
                icon={icon}
                color={color}
                className="mx-auto mb-[18px] !size-[46px] !rounded-xl !text-xl"
              />
              <div className="font-display text-[38px] leading-tight font-semibold text-ink">
                <CountUp to={n} suffix={suffix} />
              </div>
              <h4 className="mt-2 mb-1 text-[15px] font-medium">{title}</h4>
              <p className="text-xs text-muted">{sub}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-[34px] flex justify-center">
          <div className="flex items-center gap-3 rounded-full border border-line bg-white py-2 pr-[18px] pl-2.5 text-[13px] shadow-soft">
            <Avatars />
            Join <b className="text-brand-500">1,00,000+</b> smart investors
          </div>
        </div>
      </Container>
    </div>
  );
}

/* ───────────── HOW IT WORKS ───────────── */
const STEPS = [
  [
    "pointer",
    "green",
    "#059669",
    "Choose a Tool",
    "Pick from our collection of calculators and quizzes designed for Indian markets.",
    "after:bg-emerald-50",
  ],
  [
    "pencil",
    "blue",
    "#2563eb",
    "Enter Your Details",
    "Fill in your information using our simple, easy-to-understand forms.",
    "after:bg-blue-50",
  ],
  [
    "bulb",
    "orange",
    "#f97316",
    "See Results",
    "Get instant calculations and clear explanations you can understand.",
    "after:bg-amber-50",
  ],
  [
    "rocket",
    "purple",
    "#9333ea",
    "Make Decisions",
    "Use your new knowledge to make smart financial choices.",
    "after:bg-purple-50",
  ],
];

export function HowItWorks() {
  return (
    <section className="py-[90px]">
      <Container>
        <SectionHeading
          pill="Simple Process"
          pillIcon="chev"
          title="How It Works"
          subtitle="Four simple steps to better financial understanding"
        />
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([icon, color, hex, title, text, corner], i) => (
            <Reveal
              key={title}
              className={cx(
                "relative rounded-2xl border border-line bg-white px-[22px] pt-11 pb-[26px] transition duration-250 after:absolute after:top-0 after:right-0 after:size-[60px] after:rounded-tr-2xl after:rounded-bl-[60px] after:opacity-70 hover:-translate-y-1 hover:shadow-soft",
                corner,
              )}
            >
              <span
                className="absolute -top-3.5 left-5 grid size-8 place-items-center rounded-lg font-display text-sm font-semibold text-white"
                style={{ background: hex }}
              >
                {i + 1}
              </span>
              <IconTile
                icon={icon}
                color={color}
                className="relative z-10 mb-[22px] !size-[46px] !rounded-xl !text-xl"
              />
              <h3 className="mb-2.5 text-[17px] font-semibold">{title}</h3>
              <p className="text-sm text-muted">{text}</p>
              {i < 3 && (
                <span className="absolute top-[110px] -right-[17px] z-10 hidden size-5 place-items-center rounded-full border border-line bg-canvas text-[11px] text-muted lg:grid">
                  <Icon name="chev" />
                </span>
              )}
            </Reveal>
          ))}
        </div>
        <div className="mt-[50px] text-center text-sm text-muted">
          Ready to get started?
          <br />
          <Button
            href="#calculators"
            variant="dark"
            size="sm"
            iconRight="chev"
            className="mt-3 !px-5 !py-[11px]"
          >
            Try a Calculator Now
          </Button>
        </div>
      </Container>
    </section>
  );
}

/* ───────────── CALCULATORS SHOWCASE ───────────── */
const SMALL = [
  ["#emi", "home", "blue", "EMI Calculator", "Plan your loan EMIs smartly", "Loans", true],
  ["#fd", "piggy", "orange", "FD Calculator", "Fixed deposit maturity value", "Savings"],
  [
    "#retirement",
    "briefcase",
    "red",
    "Retirement Calculator",
    "Plan for a secure retirement",
    "Planning",
    true,
  ],
  ["#housing-loan", "building", "cyan", "Housing Loan", "Home loan affordability check", "Real Estate"],
];

function SmallCard([href, icon, color, title, text, tag, popular]) {
  return (
    <Reveal
      as="a"
      href={href}
      className="relative block rounded-2xl border border-line bg-white px-5 py-6 transition duration-250 hover:-translate-y-1 hover:shadow-soft"
    >
      {popular && (
        <span className="absolute -top-2.5 -right-1.5 rounded-full bg-brand-500 px-[9px] py-[3px] text-[10.5px] font-semibold text-white">
          Popular
        </span>
      )}
      <IconTile icon={icon} color={color} className="mb-[22px]" />
      <h3 className="mb-2 text-base font-medium">{title}</h3>
      <p className="text-[12.5px] text-muted">{text}</p>
      <div className="mt-[22px] text-[10.5px] tracking-[.1em] text-faint uppercase">{tag}</div>
    </Reveal>
  );
}

function FeatureCard({ href, label, labelIcon, accent, icon, iconBg, title, text, chips, gradient }) {
  return (
    <Reveal
      as="a"
      href={href}
      className={cx(
        "relative block rounded-2xl border p-[26px] transition duration-250 hover:-translate-y-1 hover:shadow-soft sm:col-span-2 lg:col-span-1",
        gradient,
      )}
    >
      <span
        className="mb-3.5 inline-flex items-center gap-[5px] rounded-full px-2.5 py-[3px] text-[10.5px] font-semibold text-white"
        style={{ background: accent }}
      >
        <Icon name={labelIcon} />
        {label}
      </span>
      <div className="flex gap-[18px]">
        <span
          className="grid size-[46px] shrink-0 place-items-center rounded-[10px] text-lg"
          style={{ background: iconBg, color: accent }}
        >
          <Icon name={icon} />
        </span>
        <div>
          <h3 className="mb-2.5 text-lg font-medium">{title}</h3>
          <p className="text-sm leading-[1.7] text-body">{text}</p>
          <div className="mt-[18px] flex flex-wrap items-center gap-2 pr-10">{chips}</div>
        </div>
      </div>
      <span
        className="absolute right-4 bottom-4 grid size-[34px] place-items-center rounded-full text-base text-white"
        style={{ background: accent }}
      >
        <Icon name="arrow" />
      </span>
    </Reveal>
  );
}
const Chip = ({ className = "", children }) => (
  <span
    className={cx(
      "rounded-md border border-line bg-white px-2.5 py-[5px] text-[12.5px] text-muted",
      className,
    )}
  >
    {children}
  </span>
);

export function CalculatorsShowcase() {
  return (
    <section id="home-calculators" className="line-grid bg-canvas py-[90px]">
      <Container>
        <div className="mb-[46px] flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[.08em] text-brand-500 uppercase">
              <Icon name="sparkles" />
              Financial Tools
            </p>
            <h2 className="mt-1.5 mb-2 text-[clamp(28px,3.5vw,32px)] font-semibold">Powerful Calculators</h2>
            <p className="text-sm text-muted">Free tools to help you make smarter financial decisions</p>
          </div>
          <a
            href="#calculators"
            className="flex items-center gap-2 font-display font-semibold text-brand-500"
          >
            See all calculators <Icon name="arrow" />
          </a>
        </div>
        <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <FeatureCard
            href="#real-sip"
            label="Most Used"
            labelIcon="trend"
            accent="#059669"
            icon="trend"
            iconBg="#d9f5e8"
            title="SIP Calculator"
            text="Calculate your wealth growth with systematic investment plans. See how small monthly investments compound into significant wealth over time."
            gradient="bg-[linear-gradient(120deg,#effcf6,#fff_70%)] border-[#c9efdd]"
            chips={
              <>
                <Chip>
                  Monthly: <b className="font-semibold text-ink">₹10,000</b>
                </Chip>
                <Chip className="!border-[#c9efdd] !bg-brand-50 !text-brand-500">
                  Returns: <b className="font-semibold">₹35.9L</b>
                </Chip>
              </>
            }
          />
          {SmallCard(SMALL[0])}
          {SmallCard(SMALL[1])}
          <FeatureCard
            href="#income-tax"
            label="Tax Season"
            labelIcon="calc"
            accent="#9333ea"
            icon="calc"
            iconBg="#f1e6fd"
            title="Tax Calculator"
            text="Estimate your income tax liability and plan deductions to maximize savings under old and new tax regimes."
            gradient="bg-[linear-gradient(120deg,#fbf5ff,#fff_70%)] border-[#eadcf9]"
            chips={
              <>
                <Chip>Old Regime</Chip>
                <Chip className="!border-[#eadcf9] !bg-purple-50 !text-purple-600">New Regime</Chip>
                <span className="text-[12.5px] text-muted">Compare both</span>
              </>
            }
          />
          {SmallCard(SMALL[2])}
          {SmallCard(SMALL[3])}
        </div>
      </Container>
    </section>
  );
}

/* ───────────── WHY CHOOSE US ───────────── */
export function WhyChooseUs() {
  return (
    <section className="py-[90px]">
      <Container>
        <SectionHeading
          pill="Why Choose Us"
          title={
            <>
              Simple &amp; <span className="text-brand-400">Trustworthy</span>
            </>
          }
          subtitle="Tools designed to help you understand your finances better"
        />
        <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(([icon, color, title, text]) => (
            <Reveal
              key={title}
              className="rounded-2xl border border-line bg-white p-[22px] transition duration-250 hover:-translate-y-1 hover:shadow-soft"
            >
              <IconTile icon={icon} color={color} className="mb-[22px]" />
              <h3 className="mb-2 text-[15px] font-semibold">{title}</h3>
              <p className="text-[12.5px] leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-[22px] text-[13px] text-muted">
          <span className="flex items-center gap-[7px]">
            <Icon name="shield" className="text-brand-500" />
            Bank-grade Security
          </span>
          <i className="size-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-[7px]">
            <Icon name="award" className="text-amber-500" />
            Expert Verified
          </span>
          <i className="size-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-[7px]">
            <Icon name="zap" className="text-blue-600" />
            Lightning Fast
          </span>
        </div>
      </Container>
    </section>
  );
}

/* ───────────── TESTIMONIALS ───────────── */
export function Testimonials() {
  return (
    <section id="stories" className="bg-gradient-to-b from-white to-canvas py-[90px]">
      <Container>
        <SectionHeading
          pill={
            <span className="flex items-center gap-2">
              <Stars count={1} className="text-brand-500" />
              Success Stories
            </span>
          }
          pillIcon={null}
          title={
            <>
              On a Mission to Educate <span className="text-brand-500">1 Lakh+</span> People
            </>
          }
          subtitle="About personal finance and money management."
        />
        <div className="grid gap-[26px] md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map(([ini, grad, name, role, highlight, quote, city]) => (
            <Reveal
              key={name}
              className="relative flex flex-col rounded-2xl border border-line bg-white p-[22px] transition duration-250 hover:-translate-y-[3px] hover:shadow-soft"
            >
              <span className="absolute top-[18px] right-5 font-serif text-[44px] leading-none text-[#eef2f6]">
                ”
              </span>
              <div className="mb-4 flex items-center gap-2.5">
                <span
                  className="relative grid size-10 place-items-center rounded-full text-xs font-bold text-white"
                  style={{ background: `linear-gradient(135deg,${grad})` }}
                >
                  {ini}
                  <span className="absolute -right-0.5 -bottom-0.5 grid size-[13px] place-items-center rounded-full border-2 border-white bg-brand-500 text-[7px]">
                    ✓
                  </span>
                </span>
                <div>
                  <b className="block text-[13px] font-semibold text-ink">{name}</b>
                  <small className="text-[11px] text-muted">{role}</small>
                </div>
                <Stars className="ml-auto text-[11px] text-amber-500" />
              </div>
              <span className="mb-4 self-start rounded-full border border-[#c9efdd] bg-brand-50 px-2.5 py-[3px] text-[11px] font-medium text-brand-600">
                {highlight}
              </span>
              <blockquote className="flex-1 text-[13.5px] leading-[1.75] text-body">“{quote}”</blockquote>
              <div className="mt-[18px] border-t border-slate-100 pt-4 text-[10.5px] tracking-[.1em] text-faint uppercase">
                {city}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-[13px] text-muted">
          <span className="flex">
            {[
              ["RK", "#10b981"],
              ["PS", "#6366f1"],
              ["AP", "#d946ef"],
              ["SR", "#f59e0b"],
              ["+99K", "#e5e7eb"],
            ].map(([t, bg], i) => (
              <span
                key={t}
                className={cx(
                  "-ml-1.5 grid size-6 place-items-center rounded-full border-2 border-white text-[8.5px] font-bold first:ml-0",
                  i === 4 ? "text-muted" : "text-white",
                )}
                style={{ background: bg }}
              >
                {t}
              </span>
            ))}
          </span>
          <span className="flex items-center gap-1">
            <Stars count={1} /> <b className="text-ink">4.9/5</b> average rating
          </span>
          <span className="text-line">|</span>
          <span className="flex items-center gap-1.5">
            <Icon name="check" className="text-brand-500" />
            Verified reviews
          </span>
        </div>
      </Container>
    </section>
  );
}

/* ───────────── CALL TO ACTION ───────────── */
const FEATS = [
  ["sparkles", "Personalized expert guidance"],
  ["check", "25+ financial calculators"],
  ["headphones", "One-on-one consultations"],
  ["shield", "100% free to use"],
];

export function CallToAction() {
  const glass = "bg-white/10 border border-white/20 backdrop-blur-sm";
  return (
    <section
      id="guidance"
      className="relative overflow-hidden bg-gradient-to-br from-brand-500 to-teal-600 pt-[60px] pb-2.5 text-center text-white"
    >
      <div className="dot-grid absolute inset-0" />
      <Container className="relative">
        <div
          className={cx(
            "absolute top-0 left-0 hidden animate-bob items-center gap-2.5 rounded-xl px-3.5 py-3 text-xs font-semibold [animation-duration:6s] min-[1100px]:flex",
            glass,
          )}
        >
          <span className="grid size-[26px] place-items-center rounded-[7px] bg-white/20 text-[13px]">
            <Icon name="check" />
          </span>
          1 Lakh+ Users
        </div>
        <div
          className={cx(
            "absolute top-[430px] right-0 hidden animate-bob items-center gap-2.5 rounded-xl px-3.5 py-3 text-xs font-semibold [animation-delay:1.5s] [animation-duration:6s] min-[1100px]:flex",
            glass,
          )}
        >
          <span className="grid size-[26px] place-items-center rounded-[7px] bg-white/20 text-[13px]">
            <Icon name="lock" />
          </span>
          Bank-grade Security
        </div>
        <Pill icon="sparkles" variant="glass">
          Start Your Financial Journey Today
        </Pill>
        <h2 className="mt-6 mb-5 text-[clamp(34px,5vw,50px)] leading-[1.2] font-semibold text-white">
          Ready to Take Control of
          <br />
          <span className="text-brand-200">Your Finances?</span>
        </h2>
        <p className="mx-auto mb-[34px] max-w-[560px] text-base text-[#e5fbf2]">
          Join 1 lakh+ people who are making smarter financial decisions with our simple, easy-to-use tools.
        </p>
        <div className="mx-auto mb-[34px] grid max-w-[620px] grid-cols-2 gap-3 sm:grid-cols-4">
          {FEATS.map(([i, t]) => (
            <div
              key={t}
              className={cx(
                "flex flex-col items-center gap-2.5 rounded-[10px] px-2.5 py-3.5 text-xs leading-[1.3] font-semibold",
                glass,
              )}
            >
              <span className="grid size-[30px] place-items-center rounded-lg bg-white/15 text-[15px]">
                <Icon name={i} />
              </span>
              {t}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3.5">
          <Button href="#" variant="white" icon="sparkles">
            Get Personalized Guidance
          </Button>
          <Button href="#calculators" variant="glass" iconRight="arrow">
            Try Calculators
          </Button>
        </div>
        <div className="mt-9 mb-6 flex flex-wrap justify-center gap-4 text-[11.5px] text-brand-100">
          <span className="flex items-center gap-1.5">
            <Icon name="lock" />
            Phone OTP login
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Icon name="shield" />
            Your data stays private
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Icon name="headphones" />
            Expert financial advisors
          </span>
        </div>
      </Container>
    </section>
  );
}
