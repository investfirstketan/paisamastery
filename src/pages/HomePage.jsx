import { useEffect } from "react";
import {
  Hero,
  Stats,
  HowItWorks,
  CalculatorsShowcase,
  WhyChooseUs,
  Testimonials,
  CallToAction,
} from "@/components/home/sections.jsx";

/** Home page. `anchor` scrolls to a section (#stories, #guidance, #home-calculators). */
export default function HomePage({ anchor }) {
  useEffect(() => {
    document.title = "PaisaMastery - Master Your Financial Future";
    if (anchor)
      requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" }));
  }, [anchor]);
  return (
    <>
      <Hero />
      <Stats />
      <HowItWorks />
      <CalculatorsShowcase />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
    </>
  );
}
