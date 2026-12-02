/**
 * Site header. variant="floating" → rounded glass bar over the home hero;
 * variant="bar" → full-width bar used on calculator & quiz pages.
 */
import { useState } from "react";
import { Icon } from "@/lib/icons.jsx";
import { Button, Container, Logo, cx } from "@/components/ui.jsx";

const LINKS = [
  { href: "#calculators", label: "Calculators", icon: "calc", key: "calc" },
  { href: "#quizzes", label: "Quizzes", icon: "brain", key: "quiz" },
  { href: "#guidance", label: "Get Guidance", icon: "user", key: "guidance" },
];

export default function Header({ variant = "bar", active }) {
  const [open, setOpen] = useState(false);
  const floating = variant === "floating";
  return (
    <header
      className={cx(
        "sticky top-0 z-50",
        floating ? "py-2.5" : "border-b border-line/60 bg-canvas/85 py-2 backdrop-blur-md",
      )}
    >
      <Container wide={!floating}>
        <nav
          className={cx(
            "relative flex items-center justify-between",
            floating
              ? "rounded-[14px] border border-line/60 bg-white/75 px-[18px] py-2.5 shadow-[0_2px_12px_rgba(15,23,42,.04)] backdrop-blur-md"
              : "py-1",
          )}
        >
          <Logo />
          <div
            className={cx(
              "gap-8 text-sm md:flex",
              open
                ? "absolute inset-x-0 top-[calc(100%+10px)] flex flex-col rounded-[14px] bg-white p-5 shadow-soft md:static md:flex-row md:bg-transparent md:p-0 md:shadow-none"
                : "hidden",
            )}
          >
            {LINKS.map((l) => (
              <a
                key={l.key}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cx(
                  "flex items-center gap-[7px] transition hover:text-brand-500",
                  active === l.key && "text-brand-500",
                )}
              >
                <Icon name={l.icon} />
                {l.label}
              </a>
            ))}
          </div>
          <div className="hidden md:block">
            <Button href="#guidance" size="sm" icon="sparkles" iconRight="chev">
              Get Started
            </Button>
          </div>
          <button
            className="text-2xl text-ink md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </nav>
      </Container>
    </header>
  );
}
