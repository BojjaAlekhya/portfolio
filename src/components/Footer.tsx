import { ArrowUp } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { personal, socials } = portfolioData;

  return (
    <footer className="border-t border-white/10 bg-[#030612]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-bold text-white">
            {personal.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{personal.name}</p>
            <p className="text-xs text-slate-400">
              Data Analyst & AI / Python Developer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((social) => {
            const isExternal = social.href.startsWith("http");
            return (
              <a
                key={social.name}
                href={social.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={social.name}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
              >
                <SocialIcon name={social.name} className="h-4 w-4" />
              </a>
            );
          })}
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs text-slate-500">
          &copy; 2026 {personal.name}. Built with Next.js, TypeScript, Tailwind CSS & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
