"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layers, Wrench } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import type { SkillCategory } from "@/types/portfolio";

type FilterOption = "All" | SkillCategory;

const CATEGORIES: {
  id: FilterOption;
  label: string;
  icon: typeof Layers;
}[] = [
  { id: "All", label: "All Skills", icon: Layers },
  { id: "Frontend", label: "Frontend", icon: Code2 },
  { id: "Backend", label: "Backend & Data/AI", icon: Code2 },
  { id: "Database", label: "Database", icon: Database },
  { id: "Tools", label: "Tools", icon: Wrench },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");

  const filteredSkills =
    activeCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Categorized Tech Stack & Competencies"
          description="Core programming, database, analytics, and development tools — transparently labeled by project and certification context."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                  isActive
                    ? "text-white"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/80 to-blue-600/80 shadow-lg shadow-violet-600/25"
                  />
                ) : null}
                <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Skills Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
              className="glass-panel glass-panel-hover rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-medium tracking-wider text-violet-300 uppercase">
                    {skill.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-white">
                    {skill.name}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-blue-200">
                  {skill.context}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
