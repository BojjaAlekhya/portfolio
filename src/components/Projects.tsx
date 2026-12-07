"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { portfolioData } from "@/data/portfolio";
import type { ProjectItem } from "@/types/portfolio";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects Built with Purpose"
          description="Real-world problem solving applying Python, Artificial Intelligence, Natural Language Processing, and Machine Learning."
        />

        <div className="space-y-8">
          {portfolioData.projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <article className="glass-panel glass-panel-hover overflow-hidden rounded-3xl">
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Project Preview Image */}
                  <div className="relative min-h-[260px] overflow-hidden bg-[#070b19] lg:col-span-5 lg:min-h-full">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-[#050816]/20 lg:bg-gradient-to-r lg:from-transparent lg:to-[#0b1124]/60"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-[#050816]/80 px-3 py-1 text-xs font-medium text-violet-200 backdrop-blur-md">
                      <Cpu className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                      {project.status}
                    </span>
                  </div>

                  {/* Project Details */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                        {project.subtitle}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {project.highlights.map((point, pointIdx) => (
                          <li
                            key={pointIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-medium text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-violet-400/45 hover:bg-violet-500/15 focus-visible:outline-2 focus-visible:outline-violet-400"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub Profile</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </a>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-violet-400"
                        >
                          <Layers className="h-4 w-4" aria-hidden="true" />
                          <span>View Case Study</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study modal"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
                {selectedProject.subtitle}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 pr-10 text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-6 space-y-5">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h4 className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
                    Problem Statement
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.architectureNotes.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h4 className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
                    AI / NLP Technical Approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.architectureNotes.approach}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h4 className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                    Outcome & Impact
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.architectureNotes.impact}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Open GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
