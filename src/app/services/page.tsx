import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { clinic } from "@/content/clinic";
import { diagnosticServices, activeServices } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Configurable consultation and diagnostic support information for Heart Care – Dr. Pranav Kumar in Bhagalpur.",
  openGraph: {
    title: "Services | Heart Care – Dr. Pranav Kumar",
    description:
      "Consultation, ECG, ECHO, TMT, Holter, and pacemaker support information, pending owner confirmation where needed.",
  },
};

export default function ServicesPage() {
  const phoneHref = clinic.phone
    ? `tel:${clinic.phone.replace(/[^\d+]/g, "")}`
    : "";

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Heart-care consultation and support information"
        intro="Services are shown from local config only. Each item can be confirmed, revised, or removed before the owner approves final website content."
      />
      <Section
        title="Available service information"
        intro="Plain-language cards help patients understand what to ask about when they contact the clinic."
      >
        {activeServices.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {activeServices.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-600 shadow-sm">
            Service details are awaiting owner confirmation.
          </div>
        )}
      </Section>
      {diagnosticServices.length > 0 && (
        <Section
          tone="slate"
          title="Diagnostic support"
          intro="These items are configurable and should be confirmed with the clinic for current availability."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {diagnosticServices.map((service) => (
              <div
                key={service.title}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-[0_16px_36px_rgba(15,23,42,0.05)]"
              >
                <p className="text-sm font-semibold text-slate-950">
                  {service.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Confirm current availability directly with the clinic.
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}
      <Section
        tone="navy"
        title="Need to confirm a service before visiting?"
        intro="Call the clinic when a phone number is confirmed, or use the contact page to review location and timing details."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          {clinic.phone && (
            <ButtonLink href={phoneHref} variant="primary">
              Call Clinic
            </ButtonLink>
          )}
          <ButtonLink href="/contact" variant="secondary">
            Contact Details
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
