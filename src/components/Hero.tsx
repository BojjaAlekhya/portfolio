"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import Image from "next/image";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { personal, socials } = portfolioData;

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{personal.availability}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="text-gradient">{personal.name}</span>
            </h1>

            <p className="mt-4 text-lg font-semibold text-violet-300 sm:text-xl lg:text-2xl">
              {personal.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {personal.careerObjective}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:scale-[1.02] hover:shadow-violet-600/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-violet-400/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <Sparkles className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Featured Project</span>
              </a>

              <a
                href={personal.resumeUrl}
                download="Bojja_Alekhya_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white sm:hidden"
              >
                <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <span className="mr-1 text-xs font-medium tracking-wider text-slate-400 uppercase">
                Connect:
              </span>
              {socials.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`${social.name}: ${social.label}`}
                    title={social.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-400"
                  >
                    <SocialIcon name={social.name} className="h-4 w-4 text-violet-300" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Profile Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Ambient Backlight */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-violet-600/30 via-blue-500/20 to-cyan-400/20 blur-2xl"
              />

              <div className="glass-panel relative overflow-hidden rounded-[2rem] p-3">
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#070b19]">
                  <Image
                    src={personal.profileImage}
                    alt={personal.profileImageAlt}
                    fill
                    sizes="(max-width: 768px) 90vw, 384px"
                    priority
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050816]/90 via-[#050816]/30 to-transparent"
                  />
                </div>

                {/* Quick Verified Identity Bar */}
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-white/5 bg-white/[0.03] p-3 text-center">
                  <div>
                    <p className="font-mono text-sm font-bold text-white">8.11</p>
                    <p className="text-[11px] text-slate-400">MCA CGPA</p>
                  </div>
                  <div className="border-x border-white/10">
                    <p className="font-mono text-sm font-bold text-violet-300">
                      Python & SQL
                    </p>
                    <p className="text-[11px] text-slate-400">Core Stack</p>
                  </div>
                  <div>
                    <p className="font-mono text-sm font-bold text-blue-300">MERN</p>
                    <p className="text-[11px] text-slate-400">Certified</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
