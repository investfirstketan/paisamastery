/**
 * Quiz pages:  <QuizzesPage> list (#quizzes)  ·  <QuizPage> player + results (#quiz-<id>)
 * Questions live in src/data/quizzes.js
 */
import { useEffect, useState } from "react";
import { Icon } from "@/lib/icons.jsx";
import { QUIZZES } from "@/data/quizzes.js";
import { byId } from "@/calculators/index.js";
import { Container, IconTile, Pill, cx } from "@/components/ui.jsx";

const BEST_KEY = "pm-quiz-best";
const getBest = () => {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY)) || {};
  } catch {
    return {};
  }
};
const saveBest = (id, score) => {
  try {
    const b = getBest();
    if (!(b[id] >= score)) localStorage.setItem(BEST_KEY, JSON.stringify({ ...b, [id]: score }));
  } catch {}
};
const LEVEL = {
  Beginner: "bg-emerald-50 text-emerald-600",
  Intermediate: "bg-amber-50 text-amber-600",
  Advanced: "bg-rose-50 text-rose-600",
};

const BackLink = ({ href, children }) => (
  <a href={href} className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-brand-500">
    <Icon name="back" />
    {children}
  </a>
);

export function QuizzesPage() {
  const total = QUIZZES.reduce((s, q) => s + q.qs.length, 0);
  const best = getBest();
  useEffect(() => {
    document.title = "Financial Quizzes - PaisaMastery";
  }, []);
  return (
    <div className="bg-white">
      <div className="bg-[radial-gradient(ellipse_at_8%_0%,#f3e8ff_0,transparent_45%),radial-gradient(ellipse_at_92%_40%,#eef2ff_0,transparent_45%),linear-gradient(#fcfaff,#fff)] pt-[34px] pb-[30px]">
        <Container wide>
          <BackLink href="#home">Back to Home</BackLink>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex items-start gap-[18px]">
              <span className="grid size-14 shrink-0 place-items-center rounded-[15px] bg-gradient-to-br from-purple-500 to-purple-600 text-[27px] text-white shadow-[0_10px_24px_-8px_rgba(147,51,234,.55)]">
                <Icon name="brain" />
              </span>
              <div>
                <Pill icon="sparkles" variant="purple" className="!px-[11px] !py-1 !text-[11.5px]">
                  Learn &amp; Earn Knowledge
                </Pill>
                <h1 className="mt-2 mb-1.5 text-[clamp(30px,4vw,44px)] leading-[1.15] font-semibold">
                  Financial <span className="text-brand-500">Quizzes</span>
                </h1>
                <p className="text-[15.5px]">Test your knowledge and learn about finance the fun way</p>
              </div>
            </div>
            <div className="flex gap-3.5">
              {[
                [QUIZZES.length, "Quizzes"],
                [Math.floor(total / 10) * 10 + "+", "Questions"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  className="min-w-[74px] rounded-xl border border-line bg-white px-[18px] py-3 text-center shadow-soft"
                >
                  <b className="block font-display text-[22px] leading-tight font-semibold text-purple-600">
                    {n}
                  </b>
                  <small className="text-[11px] text-muted">{l}</small>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
      <Container wide>
        <div className="grid gap-[22px] pt-[30px] pb-16 md:grid-cols-2">
          {QUIZZES.map((q) => (
            <a
              key={q.id}
              href={`#quiz-${q.id}`}
              style={{ "--qc": q.qc }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#eef0f3] bg-white px-6 pt-6 shadow-[0_1px_3px_rgba(15,23,42,.05)] transition duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-[var(--qc)] after:transition-transform after:duration-300 hover:-translate-y-[3px] hover:shadow-soft hover:after:scale-x-100"
            >
              <span
                className={cx(
                  "absolute top-[22px] right-[22px] flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[11px] font-semibold before:size-1.5 before:rounded-full before:bg-current",
                  LEVEL[q.level],
                )}
              >
                {q.level}
              </span>
              <IconTile
                icon={q.icon}
                color={q.color}
                className="mb-[22px] !size-[46px] !rounded-xl !text-[21px]"
              />
              <h3 className="mb-2 text-[17.5px] font-semibold">{q.name}</h3>
              <p className="flex-1 text-sm text-muted">{q.desc}</p>
              <div className="-mx-6 mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 px-6 pt-4 pb-5 text-[12.5px] text-faint transition-colors group-hover:bg-canvas">
                <span className="flex items-center gap-1.5">
                  <Icon name="help" />
                  {q.qs.length} Questions
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="clock" />
                  {q.mins} min
                </span>
                {best[q.id] != null && (
                  <span className="flex items-center gap-1.5 font-medium text-emerald-600">
                    <Icon name="trophy" />
                    Best {best[q.id]}/{q.qs.length}
                  </span>
                )}
                <span className="ml-auto flex items-center gap-2 text-[13.5px] font-semibold text-[var(--qc)] transition-all group-hover:gap-[11px]">
                  <Icon name="play" className="fill-current stroke-none" />
                  {best[q.id] != null ? "Retake" : "Start"}
                  <Icon name="chev" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </div>
  );
}

export function QuizPage({ quiz: q }) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const picked = answers[i];
  const [text, opts, correct, why] = q.qs[i];
  const score = answers.filter((a, k) => a === q.qs[k][2]).length;

  useEffect(() => {
    document.title = `${q.name} Quiz - PaisaMastery`;
  }, [q]);
  const answer = (k) => picked == null && setAnswers((a) => Object.assign([...a], { [i]: k }));
  const next = () => {
    if (picked == null) return;
    if (i < q.qs.length - 1) setI(i + 1);
    else {
      saveBest(q.id, score);
      setDone(true);
      window.scrollTo({ top: 0 });
    }
  };
  const restart = () => (setI(0), setAnswers([]), setDone(false), window.scrollTo({ top: 0 }));

  // keyboard: 1-4 or A-D to answer, Enter for next
  useEffect(() => {
    if (done) return;
    const onKey = (e) => {
      if (e.target.matches("input,select,textarea")) return;
      let k = "1234".indexOf(e.key);
      if (k < 0) k = "abcd".indexOf(e.key.toLowerCase());
      if (k >= 0 && k < opts.length) answer(k);
      else if (e.key === "Enter") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="bg-white" style={{ "--qc": q.qc }}>
      <Container wide>
        <div className="mx-auto max-w-[780px] pt-[30px] pb-[72px]">
          <BackLink href="#quizzes">All quizzes</BackLink>
          {done ? (
            <QuizResult quiz={q} answers={answers} score={score} onRestart={restart} />
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <IconTile
                    icon={q.icon}
                    color={q.color}
                    className="!size-[42px] !rounded-[11px] !text-[19px]"
                  />
                  <div>
                    <b className="block font-display text-base font-semibold text-ink">{q.name}</b>
                    <small className="text-[12.5px] text-muted">
                      {q.level} · {q.qs.length} questions
                    </small>
                  </div>
                </div>
                <div className="text-sm text-muted">
                  Question <b className="text-ink">{i + 1}</b> of {q.qs.length}
                </div>
              </div>
              <div className="mt-4 mb-6 h-2 overflow-hidden rounded-full bg-slate-100">
                <i
                  className="block h-full rounded-full bg-[var(--qc)] transition-[width] duration-400"
                  style={{ width: `${((i + (picked != null ? 1 : 0)) / q.qs.length) * 100}%` }}
                />
              </div>
              <div className="rounded-[18px] border border-line bg-white p-[22px] shadow-soft sm:p-[30px]">
                <h2 className="mb-[22px] text-[clamp(19px,2.2vw,23px)] leading-snug font-semibold">{text}</h2>
                <div className="grid gap-3">
                  {opts.map((o, k) => {
                    const isRight = picked != null && k === correct,
                      isWrong = picked === k && k !== correct;
                    return (
                      <button
                        key={k}
                        disabled={picked != null}
                        onClick={() => answer(k)}
                        className={cx(
                          "flex w-full items-center gap-3.5 rounded-xl border-[1.5px] bg-white px-4 py-[13px] text-left text-[15px] text-ink transition",
                          isRight
                            ? "border-emerald-500 bg-emerald-50"
                            : isWrong
                              ? "border-rose-500 bg-rose-50"
                              : picked != null
                                ? "border-line opacity-60"
                                : "border-line hover:translate-x-0.5 hover:border-[var(--qc)] hover:bg-[#fafbff]",
                        )}
                      >
                        <span
                          className={cx(
                            "grid size-[30px] shrink-0 place-items-center rounded-lg text-[13px] font-semibold",
                            isRight
                              ? "bg-emerald-500 text-white"
                              : isWrong
                                ? "bg-rose-500 text-white"
                                : "bg-slate-100 text-muted",
                          )}
                        >
                          {"ABCD"[k]}
                        </span>
                        <span>{o}</span>
                        {isRight && <Icon name="check" className="ml-auto size-[18px] text-emerald-600" />}
                        {isWrong && <Icon name="x" className="ml-auto size-[18px] text-rose-600" />}
                      </button>
                    );
                  })}
                </div>
                {picked != null && (
                  <div
                    className={cx(
                      "mt-[18px] flex gap-2.5 rounded-xl px-4 py-3.5 text-sm leading-relaxed",
                      picked === correct ? "bg-emerald-50 text-emerald-900" : "bg-orange-50 text-orange-900",
                    )}
                  >
                    <Icon name={picked === correct ? "check" : "info"} className="mt-[3px] size-4 shrink-0" />
                    <div>
                      <b>{picked === correct ? "Correct!" : "Not quite."}</b> {why}
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-[22px] flex items-center justify-between gap-3">
                <span className="text-sm text-muted">
                  Score: <b className="text-ink">{score}</b> / {answers.filter((a) => a != null).length}
                </span>
                <button
                  onClick={next}
                  disabled={picked == null}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--qc)] px-[22px] py-3 font-display text-[14.5px] font-semibold text-white transition hover:-translate-y-px hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0"
                >
                  {i === q.qs.length - 1 ? "See results" : "Next question"} <Icon name="arrow" />
                </button>
              </div>
              {q.note && <p className="mt-3.5 text-center text-xs text-faint">{q.note}</p>}
            </>
          )}
        </div>
      </Container>
    </div>
  );
}

function QuizResult({ quiz: q, answers, score, onRestart }) {
  const n = q.qs.length,
    p = Math.round((score / n) * 100),
    R = 54,
    C = 2 * Math.PI * R;
  const [title, msg] =
    p === 100
      ? ["Perfect score! 🏆", "You've mastered this topic."]
      : p >= 80
        ? ["Excellent work!", "You have a strong grasp of this topic."]
        : p >= 50
          ? ["Good effort!", "Review the explanations below to fill the gaps."]
          : ["Keep learning!", "Go through the answers below, then try again."];
  return (
    <>
      <div className="rounded-[18px] border border-line bg-white px-[30px] py-9 text-center shadow-soft">
        <svg width="140" height="140" viewBox="0 0 140 140" className="mx-auto">
          <circle cx="70" cy="70" r={R} fill="none" stroke="#f1f5f9" strokeWidth="12" />
          <circle
            cx="70"
            cy="70"
            r={R}
            fill="none"
            stroke={q.qc}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(C * p) / 100} ${C}`}
            transform="rotate(-90 70 70)"
          />
          <text
            x="70"
            y="68"
            textAnchor="middle"
            fontFamily="Lexend,Inter,sans-serif"
            fontSize="30"
            fontWeight="600"
            fill="#0f172a"
          >
            {score}/{n}
          </text>
          <text x="70" y="92" textAnchor="middle" fontSize="13" fill="#64748b">
            {p}%
          </text>
        </svg>
        <h2 className="mt-3.5 mb-1.5 text-2xl font-semibold">{title}</h2>
        <p className="text-muted">{msg}</p>
        <div className="mt-[22px] flex flex-wrap justify-center gap-3">
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--qc)] px-[22px] py-3 font-display text-[14.5px] font-semibold text-white hover:brightness-110"
          >
            <Icon name="refresh" /> Retake quiz
          </button>
          <a
            href="#quizzes"
            className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-white px-[22px] py-3 font-display text-[14.5px] font-semibold text-ink hover:border-[var(--qc)] hover:text-[var(--qc)]"
          >
            All quizzes
          </a>
        </div>
      </div>

      <h3 className="mt-[34px] mb-3.5 text-base font-semibold">Put it into practice</h3>
      <div className="grid gap-3 md:grid-cols-3">
        {q.related
          .map((id) => byId[id])
          .filter(Boolean)
          .map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="flex items-center gap-3 rounded-xl border border-line bg-white p-3.5 text-[13px] transition hover:border-brand-500 hover:shadow-soft"
            >
              <IconTile icon={c.icon} color={c.color} size="sm" />
              <span className="min-w-0">
                <b className="block font-semibold text-ink">{c.name}</b>
                <small className="line-clamp-1 text-[11.5px] text-muted">{c.desc}</small>
              </span>
              <Icon name="arrow" className="ml-auto shrink-0 text-faint" />
            </a>
          ))}
      </div>

      <h3 className="mt-[34px] mb-3.5 text-base font-semibold">Review your answers</h3>
      <div className="grid gap-3">
        {q.qs.map(([t, o, c, w], k) => {
          const ok = answers[k] === c;
          return (
            <div
              key={k}
              className={cx(
                "rounded-xl border border-l-4 border-line bg-white px-[18px] py-4 text-sm",
                ok ? "border-l-emerald-500" : "border-l-rose-500",
              )}
            >
              <div className="flex items-start gap-2.5 text-ink">
                <Icon
                  name={ok ? "check" : "x"}
                  className={cx("mt-[3px] size-4 shrink-0", ok ? "text-emerald-500" : "text-rose-600")}
                />
                <b>
                  {k + 1}. {t}
                </b>
              </div>
              <div className="ml-[26px]">
                {!ok && <p className="mt-1.5 text-rose-700">Your answer: {o[answers[k]]}</p>}
                <p className="mt-1.5">
                  Correct answer: <b>{o[c]}</b>
                </p>
                <p className="mt-1.5 text-[13px] text-muted">{w}</p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
