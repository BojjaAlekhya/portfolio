"use client";

import { ArrowUpRight, Briefcase, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Training"
          title="Practical Training & Academic Development"
          description="Hands-on certification training and academic project execution preparing me for entry-level Data Analyst and engineering roles."
        />

        {/* Transparent Entry-Level Banner */}
        <Reveal className="mb-10">
          <div className="glass-panel flex flex-col items-start justify-between gap-4 rounded-2xl border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white sm:text-base">
                  Entry-Level Candidate — Ready to Contribute
                </h3>
                <p className="mt-0.5 text-sm text-slate-300">
                  Actively seeking my first full-time Data Analyst or Junior Developer role to apply Python, SQL, MySQL, and analytical problem-solving.
                </p>
              </div>
            </div>
            <a
              href="#contact"
              className="shrink-0 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
            >
              Discuss an Opportunity
            </a>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-blue-500/40 before:to-transparent md:before:block">
          {portfolioData.experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <div className="relative md:pl-14">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 left-3 hidden h-4 w-4 rounded-full border-2 border-violet-400 bg-[#050816] shadow-[0_0_12px_rgba(139,92,246,0.7)] md:block"
                />

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-0.5 text-xs font-medium text-violet-300">
                          <Briefcase className="h-3 w-3" aria-hidden="true" />
                          {item.type}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-xl font-bold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-blue-300">
                        {item.organization}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                    </div>

                    {item.credentialUrl ? (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/40 hover:text-white"
                      >
                        <span>Verify Credential</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {item.description.map((line, lineIdx) => (
                      <li key={lineIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
