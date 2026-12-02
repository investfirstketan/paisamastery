/**
 * Tiny hash router. Page addresses look like  #emi, #calculators, #cat-loan, #quizzes, #quiz-tax-planning.
 * Hash links work on any host (Netlify, Vercel, GitHub Pages, a single HTML file) with no server setup.
 */
import { useEffect, useState } from "react";

const read = () => decodeURIComponent(window.location.hash.slice(1));

export function useHashRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export function navigate(to, { replace = false } = {}) {
  if (replace) {
    window.history.replaceState(null, "", "#" + to);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else if (read() === to) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = to;
  }
}
