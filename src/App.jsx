/**
 * App shell: picks the page from the address (#...) and wraps it with header + footer.
 *   #home (or nothing)   → home page          #stories / #guidance / #home-calculators → home, scrolled
 *   #calculators         → all calculators    #cat-<category>  → one category
 *   #<calculator-id>     → that calculator    #quizzes → quizzes   #quiz-<id> → play a quiz
 */
import { useEffect, useState } from "react";
import { useHashRoute } from "@/lib/router.js";
import { byId } from "@/calculators/index.js";
import { CATS } from "@/data/categories.js";
import { quizById } from "@/data/quizzes.js";
import Header from "@/components/layout/Header.jsx";
import Footer from "@/components/layout/Footer.jsx";
import HomePage from "@/pages/HomePage.jsx";
import { CalculatorsLayout, CalculatorListPage, CalculatorPage } from "@/pages/CalculatorsPages.jsx";
import { QuizzesPage, QuizPage } from "@/pages/QuizPages.jsx";

const HOME_ANCHORS = ["stories", "guidance", "home-calculators"];

export default function App() {
  const route = useHashRoute();
  const [query, setQuery] = useState("");

  let view = "home",
    page;
  const catId = route.startsWith("cat-") && CATS.some((c) => "cat-" + c.id === route) ? route.slice(4) : null;

  if (route === "quizzes") {
    view = "quiz";
    page = <QuizzesPage />;
  } else if (route.startsWith("quiz-") && quizById[route.slice(5)]) {
    view = "quiz";
    page = <QuizPage key={route} quiz={quizById[route.slice(5)]} />;
  } else if (byId[route]) {
    view = "calc";
    page = (
      <CalculatorsLayout activeCat={byId[route].cat} query={query} setQuery={setQuery}>
        <CalculatorPage key={route} calc={byId[route]} />
      </CalculatorsLayout>
    );
  } else if (route === "calculators" || catId) {
    view = "calc";
    page = (
      <CalculatorsLayout activeCat={catId || "all"} query={query} setQuery={setQuery}>
        <CalculatorListPage cat={catId || "all"} query={query} />
      </CalculatorsLayout>
    );
  } else {
    page = <HomePage anchor={HOME_ANCHORS.includes(route) ? route : null} />;
  }

  // scroll to top on page change (home anchors handle their own scrolling)
  useEffect(() => {
    if (!HOME_ANCHORS.includes(route)) window.scrollTo({ top: 0 });
    if (byId[route]) setQuery("");
  }, [route]);

  const home = view === "home";
  return (
    <div className="min-h-screen bg-white">
      <Header
        variant={home ? "floating" : "bar"}
        active={view === "calc" ? "calc" : view === "quiz" ? "quiz" : null}
      />
      <main>{page}</main>
      <Footer wide={!home} />
    </div>
  );
}
