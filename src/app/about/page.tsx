import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { clinic } from "@/content/clinic";
import { pageCopy } from "@/content/pageCopy";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Heart Care – Dr. Pranav Kumar, a cardiology-focused clinic in Adampur, Bhagalpur.",
  openGraph: {
    title: "About Heart Care – Dr. Pranav Kumar",
    description:
      "Clinic overview, heart-care focus, location accessibility, and care approach.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A focused heart-care clinic in Adampur"
        intro="Heart Care presents clear information for patients looking for heart-care consultation, visit timings, and contact details in Bhagalpur."
      />
      <Section title="Clinic overview" intro={pageCopy.about}>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-navy p-8 text-white shadow-[0_22px_55px_rgba(11,31,51,0.2)]">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-200">
              {clinic.focus}
            </p>
            <h2 className="mt-4 text-3xl font-semibold">{clinic.name}</h2>
            <p className="mt-5 text-sm leading-6 text-slate-300">
              {clinic.addressSignal}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {pageCopy.approach.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-600 shadow-[0_16px_36px_rgba(15,23,42,0.05)]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section
        tone="slate"
        title="Information kept intentionally conservative"
        intro="Doctor qualifications, hospital affiliations, exact experience, awards, and historical claims are not shown unless confirmed in the local clinic config."
      >
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-600 shadow-sm">
          The current demo focuses on verified basics: clinic name, area,
          address signal, timings, and heart-care focus. Additional owner-approved
          information can be added later without changing the site structure.
        </div>
      </Section>
    </>
  );
}
