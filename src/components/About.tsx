"use client";

import { BrainCircuit, CheckCircle2, Compass, GraduationCap, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: "Postgraduate",
    value: "MCA (CGPA 8.11)",
    sub: "2024 – 2026",
  },
  {
    icon: BrainCircuit,
    label: "AI & NLP Project",
    value: "Exam Automation",
    sub: "Subjective + MCQ",
  },
  {
    icon: Sparkles,
    label: "Certification",
    value: "Full Stack MERN",
    sub: "SmartBridge",
  },
  {
    icon: Compass,
    label: "Target Role",
    value: "Data Analyst",
    sub: "Entry-Level Ready",
  },
];

const AREAS_OF_INTEREST = [
  "Data Analytics",
  "Data Science",
  "Data Structures & Algorithms",
  "Data Visualization",
  "Data Preprocessing",
];

export function About() {
  const { personal, softSkills } = portfolioData;

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Analytical Mindset Meets Full-Stack Curiosity"
          description="Grounded in computer applications, data analytics, and practical AI/NLP problem solving."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative & Quick Stats */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Turning Structured Data & Logic into Real Solutions
              </h3>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-300">
                {personal.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors hover:border-violet-400/30"
                    >
                      <Icon className="h-5 w-5 text-violet-400" aria-hidden="true" />
                      <p className="mt-2.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        {item.value}
                      </p>
                      <p className="text-xs text-slate-400">{item.sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Soft Skills & Areas of Interest */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white">
                Soft Skills & Strengths
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Core interpersonal and analytical qualities I bring to every team.
              </p>
              <ul className="mt-5 space-y-3">
                {softSkills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-sm text-slate-200">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white">Areas of Interest</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {AREAS_OF_INTEREST.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-200"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
