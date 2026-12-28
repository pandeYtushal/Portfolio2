import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import About from "../components/About";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { BASE_URL, useSEO } from "../hooks/useSEO";

export default function AboutPage() {
  useSEO({
    title: "About — Tushal Anand",
    description:
      "Software engineer in Mohali, India. Experience at Freelance, Punjab Agro Center, and Metacrafters, plus skills, education, and publications.",
    canonical: `${BASE_URL}/about`,
    ogImage: `${BASE_URL}/og.png`,
  });

  return (
    <>
      <Navbar />
      <PageHeader />

      <main id="main-content" tabIndex={-1} className="pt-8 sm:pt-12">
        <div className="page-col mb-4">
          <div className="space-y-2">
            <p className="section-eyebrow">Profile</p>
            <h1 className="font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] text-[var(--text)] sm:text-[2.75rem]">
              About, experience &amp; skills
            </h1>
            <p className="max-w-[58ch] text-[15px] text-[var(--muted-foreground)]">
              The full story behind my work — internships, engineering tools, education, and publications.
            </p>
          </div>
        </div>

        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
