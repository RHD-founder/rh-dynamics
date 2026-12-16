import { ShieldCheck, ArrowUpRight } from "lucide-react";
import type { AppPolicySection } from "@/lib/apps-catalog";

export function PolicySectionList({
  sections,
  startIndex = 0,
}: {
  sections: AppPolicySection[];
  startIndex?: number;
}) {
  return (
    <>
      {sections.map((section, idx) => {
        const numberLabel = String(startIndex + idx + 1).padStart(2, "0");
        return (
          <section
            key={section.id}
            id={section.id}
            className="p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-md"
          >
            <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight mb-4 flex items-center gap-2">
              <span className="text-primary font-mono text-sm">{numberLabel}.</span>
              <span>{section.title}</span>
            </h2>

            {section.summary && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{section.summary}</span>
              </div>
            )}

            <div className="space-y-3">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-sm text-muted-foreground font-light leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 space-y-2 text-xs sm:text-sm font-mono text-muted-foreground">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.links && section.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {section.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-secondary/60 hover:bg-secondary border border-border/70 text-primary transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
