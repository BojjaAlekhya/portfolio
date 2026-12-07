import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100">
      {/* Ambient Background Gradients & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="bg-grid-pattern absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute top-[38%] -left-40 h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-[440px] w-[520px] rounded-full bg-indigo-600/12 blur-[140px]" />
      </div>

      <Navbar />

      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
