/**
 * Basic building blocks used across the site.
 *   <Container wide>  <Button>  <Pill>  <Badge>  <IconTile>  <SectionHeading>  <Reveal>  <CountUp>
 */
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/lib/icons.jsx";
import { tone } from "@/lib/tones.js";

const cx = (...c) => c.filter(Boolean).join(" ");
export { cx };

/** Page-width wrapper. `wide` = full width (calculators/quizzes); otherwise the 1120px home layout. */
export function Container({ wide = false, className = "", children }) {
  return (
    <div
      className={cx(
        wide ? "w-full px-4 sm:px-[3.5vw] 2xl:px-14" : "mx-auto w-full max-w-[1120px] px-5 sm:px-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

const BTN = {
  primary: "bg-brand-500 text-white shadow-brand hover:bg-brand-600 hover:-translate-y-px",
  outline: "bg-white text-ink border border-line shadow-soft hover:border-brand-500 hover:text-brand-500",
  dark: "bg-ink text-white hover:bg-slate-800",
  white: "bg-white text-brand-500 shadow-[0_10px_30px_-10px_rgba(0,0,0,.3)] hover:-translate-y-px",
  glass: "bg-white/10 text-white border border-white/20 backdrop-blur hover:bg-white/20",
};
const SIZE = { sm: "px-[18px] py-[9px] text-sm", md: "px-6 py-3.5 text-base" };

/** <Button href="#calculators" variant="primary|outline|dark|white|glass" size="sm|md" icon="sparkles" iconRight="arrow"> */
export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  className = "",
  children,
  ...rest
}) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      onClick={onClick}
      className={cx(
        "inline-flex items-center justify-center gap-2.5 rounded-[10px] font-display font-semibold transition duration-200",
        BTN[variant],
        SIZE[size],
        className,
      )}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </Tag>
  );
}

/** Rounded label, e.g. "100% Free Financial Tools" */
export function Pill({ icon, variant = "soft", className = "", children }) {
  const v = {
    soft: "bg-brand-100 text-brand-600",
    outline: "bg-white border border-brand-200 text-brand-600",
    glass: "bg-white/10 border border-white/20 text-white backdrop-blur",
    purple: "bg-purple-100 text-purple-700",
  }[variant];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium",
        v,
        className,
      )}
    >
      {icon && <Icon name={icon} />}
      {children}
    </span>
  );
}

/** "Popular" / "New" badge used on calculator cards */
export function Badge({ tag, className = "" }) {
  if (!tag) return null;
  const popular = tag === "popular";
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
        popular ? "bg-brand-100 text-brand-600" : "bg-blue-100 text-blue-600",
        className,
      )}
    >
      <Icon name={popular ? "zap" : "sparkles"} />
      {popular ? "Popular" : "New"}
    </span>
  );
}

/** Coloured square with an icon. size: sm | md | lg */
export function IconTile({ icon, color = "green", size = "md", className = "" }) {
  const s = {
    sm: "size-9 rounded-[9px] text-base",
    md: "size-10 rounded-[10px] text-lg",
    lg: "size-[52px] rounded-[14px] text-2xl",
  }[size];
  return (
    <span className={cx("grid shrink-0 place-items-center", s, tone(color), className)}>
      <Icon name={icon} />
    </span>
  );
}

/** Centered section title with a pill above it */
export function SectionHeading({ pill, pillIcon = "sparkles", title, subtitle }) {
  return (
    <div className="mb-14 text-center">
      {pill && <Pill icon={pillIcon}>{pill}</Pill>}
      <h2 className="mt-[18px] mb-2.5 text-[clamp(30px,4vw,42px)] font-semibold">{title}</h2>
      {subtitle && <p className="text-muted">{subtitle}</p>}
    </div>
  );
}

/** Calls back once when the element scrolls into view */
export function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current || inView) return;
    if (!("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setInView(true), io.disconnect()),
      options,
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [inView]);
  return [ref, inView];
}

/** Fades its content up when scrolled into view */
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={cx("reveal", inView && "in", className)} {...rest}>
      {children}
    </Tag>
  );
}

/** Animated number: <CountUp to={500} suffix="Cr+" /> */
export function CountUp({ to, suffix = "", duration = 1200 }) {
  const [ref, inView] = useInView();
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!inView) return;
    let raf, t0;
    const tick = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / duration, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/** Row of 5 stars */
export function Stars({ count = 5, className = "text-amber-500" }) {
  return (
    <span className={cx("inline-flex gap-0.5", className)}>
      {Array.from({ length: count }, (_, i) => (
        <Icon key={i} name="star" className="size-[1em] fill-current stroke-none" />
      ))}
    </span>
  );
}

/** Overlapping letter avatars */
export function Avatars({
  letters = ["A", "B", "C", "D"],
  ring = "border-white",
  size = "size-6 text-[10px]",
}) {
  return (
    <span className="flex">
      {letters.map((l, i) => (
        <span
          key={i}
          className={cx(
            "-ml-1.5 grid place-items-center rounded-full border-2 bg-brand-400 font-bold text-white first:ml-0",
            ring,
            size,
          )}
        >
          {l}
        </span>
      ))}
    </span>
  );
}

/** Logo used in header and footer */
export function Logo({ dark = false }) {
  return (
    <a
      href="#home"
      className={cx(
        "flex items-center gap-2.5 font-display text-xl font-semibold",
        dark ? "text-white" : "text-ink",
      )}
    >
      <span className="grid size-[38px] place-items-center rounded-[10px] bg-gradient-to-br from-brand-400 to-brand-500 text-xl text-white shadow-[0_6px_14px_-4px_rgba(5,150,105,.5)]">
        <Icon name="rupee" />
      </span>
      <span>
        Paisa<span className={dark ? "text-brand-400" : "text-brand-500"}>Mastery</span>
      </span>
    </a>
  );
}
