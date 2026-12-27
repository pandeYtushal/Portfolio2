import { useEffect } from "react";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import About from "../components/About";
import Contact from "../components/Contact";
import { useSEO, BASE_URL } from "../hooks/useSEO";
import { personSchema, websiteSchema } from "../lib/jsonld";
import StackMarquee from "../components/StackMarquee";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Blog from "../components/Blog";

function StructuredData() {
  useEffect(() => {
    const entries = [
      ["home-person-schema", personSchema()],
      ["home-website-schema", websiteSchema()],
    ] as const;
    entries.forEach(([id, data]) => {
      let script = document.querySelector<HTMLScriptElement>(
        `script[data-seo-id="${id}"]`
      );
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.dataset.seoId = id;
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(data);
    });
    return () =>
      entries.forEach(([id]) =>
        document.querySelector(`script[data-seo-id="${id}"]`)?.remove()
      );
  }, []);
  return null;
}

export default function Home() {
  useSEO({
    title: "Tushal Anand — Software Engineer",
    description:
      "Explore Tushal Anand’s software engineering work in India, including React web apps and Pulse for Windows. Read case studies, view his resume, or get in touch.",
    canonical: `${BASE_URL}/`,
    ogImage: `${BASE_URL}/og.png`,
  });

  return (
    <>
      <StructuredData />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <StackMarquee />
        <About />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
