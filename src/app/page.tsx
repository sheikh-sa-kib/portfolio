import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Terminal from "@/components/Terminal";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Thesis from "@/components/Thesis";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-signal px-4 py-3 text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Terminal />
        <Experience />
        <Projects />
        <Thesis />
        <About />
        <Contact />
      </main>
    </>
  );
}
