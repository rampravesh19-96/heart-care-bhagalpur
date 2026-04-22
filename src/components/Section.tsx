import type { ReactNode } from "react";

type SectionProps = {
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  tone?: "white" | "slate" | "navy";
  className?: string;
};

const tones = {
  white: {
    section: "bg-white",
    eyebrow: "text-teal-700",
    title: "text-slate-950",
    intro: "text-slate-600",
  },
  slate: {
    section: "bg-slate-50",
    eyebrow: "text-teal-700",
    title: "text-slate-950",
    intro: "text-slate-600",
  },
  navy: {
    section: "bg-navy text-white",
    eyebrow: "text-teal-200",
    title: "text-white",
    intro: "text-slate-300",
  },
};

export function Section({
  eyebrow,
  title,
  intro,
  children,
  tone = "white",
  className = "",
}: SectionProps) {
  return (
    <section className={`${tones[tone].section} px-5 py-18 sm:px-6 lg:px-8 lg:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {(eyebrow || title || intro) && (
          <div className="mb-10 max-w-3xl">
            {eyebrow && (
              <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.16em] ${tones[tone].eyebrow}`}>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className={`text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${tones[tone].title}`}>
                {title}
              </h2>
            )}
            {intro && (
              <p className={`mt-4 text-base leading-7 ${tones[tone].intro}`}>
                {intro}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
