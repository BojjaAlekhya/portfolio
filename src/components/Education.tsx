"use client";

import { Award, Calendar, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education & Certifications"
          description="Strong academic progression from Bachelor of Science to Master of Computer Applications, paired with verified full-stack training."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-5 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-slate-300 uppercase">
              <GraduationCap className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Degrees</span>
            </h3>

            {portfolioData.education.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.08}>
                <div className="glass-panel glass-panel-hover rounded-3xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-bold text-white sm:text-xl">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-blue-300">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="rounded-xl border border-violet-400/30 bg-violet-500/15 px-3 py-1.5 font-mono text-xs font-bold text-violet-200">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>

                  {edu.highlights?.length ? (
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {edu.highlights[0]}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="space-y-5 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-slate-300 uppercase">
              <Award className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Certifications</span>
            </h3>

            {portfolioData.certifications.map((cert, idx) => (
              <Reveal key={cert.id} delay={0.1 + idx * 0.08}>
                <div className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-6">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-blue-500/25 border border-violet-400/25 text-violet-300">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 text-xl font-bold text-white">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-blue-300">
                      {cert.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {cert.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {cert.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/15 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-violet-500/25 focus-visible:outline-2 focus-visible:outline-violet-400"
                    >
                      <span>View Verified Certificate</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
