import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactPanel } from "@/components/ContactPanel";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { clinic } from "@/content/clinic";
import { pageCopy } from "@/content/pageCopy";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact details, timings, and location for Heart Care – Dr. Pranav Kumar in Adampur, Bhagalpur.",
  openGraph: {
    title: "Contact | Heart Care – Dr. Pranav Kumar",
    description: "Clinic location, timings, and phone information.",
  },
};

export default function ContactPage() {
  const phoneHref = clinic.phone
    ? `tel:${clinic.phone.replace(/[^\d+]/g, "")}`
    : "";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Heart Care"
        intro="Clinic area, timings, and phone details are kept clear so patients can decide when to call or visit."
      />
      <Section
        title="Clinic details"
        intro="The most important visit information is shown first and kept editable in local config."
      >
        <ContactPanel />
      </Section>
      <Section tone="slate" title="Inquiry and visit guidance">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
            <h2 className="text-2xl font-semibold text-slate-950">
              Direct contact is recommended
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              This static demo does not submit forms. Patients should call the
              clinic directly for timing, service availability, and visit
              guidance.
            </p>
            {clinic.phone && (
              <ButtonLink href={phoneHref} className="mt-6">
                Call Clinic
              </ButtonLink>
            )}
            <div className="mt-6 rounded-lg bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-950">
                {clinic.timings.days}
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {clinic.timings.display}
              </p>
            </div>
          </div>
          <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm font-semibold text-slate-900">
                Name
                <input
                  className="h-11 rounded-md border border-slate-300 px-3 text-sm font-normal text-slate-900 outline-none transition focus:border-teal-700"
                  type="text"
                  name="name"
                  autoComplete="name"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-900">
                Phone
                <input
                  className="h-11 rounded-md border border-slate-300 px-3 text-sm font-normal text-slate-900 outline-none transition focus:border-teal-700"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-900">
                Message
                <textarea
                  className="min-h-32 rounded-md border border-slate-300 px-3 py-3 text-sm font-normal text-slate-900 outline-none transition focus:border-teal-700"
                  name="message"
                />
              </label>
              <button
                type="button"
                className="min-h-11 rounded-md bg-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
              >
                Static demo form only
              </button>
              <p className="text-sm leading-6 text-slate-600">
                {pageCopy.contactNote}
              </p>
            </div>
          </form>
        </div>
      </Section>
    </>
  );
}
