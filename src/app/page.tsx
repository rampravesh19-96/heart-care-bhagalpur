import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactPanel } from "@/components/ContactPanel";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { clinic } from "@/content/clinic";
import { primaryCta, secondaryCta, phoneCta } from "@/content/cta";
import { heroImage } from "@/content/gallery";
import { pageCopy } from "@/content/pageCopy";
import { activeServices, diagnosticServices } from "@/content/services";

export default function Home() {
  const phoneHref = clinic.phone
    ? `tel:${clinic.phone.replace(/[^\d+]/g, "")}`
    : "";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinic.name,
    medicalSpecialty: "Cardiovascular",
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.fullAddress,
      addressLocality: clinic.city,
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
    telephone: clinic.phone || undefined,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "18:00",
        closes: "20:00",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="bg-white px-5 py-12 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
              {pageCopy.home.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-6xl">
              {pageCopy.home.headline}
            </h1>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Clinic
                </p>
                <p className="mt-1 text-base font-semibold text-slate-950">
                  {clinic.name}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Area
                </p>
                <p className="mt-1 text-base font-semibold text-slate-950">
                  {clinic.area}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600">
              {pageCopy.home.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </ButtonLink>
              {phoneCta && (
                <ButtonLink href={phoneCta.href} variant="dark">
                  {phoneCta.label}
                </ButtonLink>
              )}
            </div>
            <div className="mt-8 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                  Timing
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  {clinic.timings.display}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                  Availability
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  {clinic.timings.days}
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-[0_28px_70px_rgba(15,23,42,0.16)]">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-lg border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                Visit information
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-950">
                {clinic.area}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {clinic.timings.days}, {clinic.timings.display}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-5 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Heart-focused consultation",
            clinic.area,
            `${clinic.timings.days} clinic timings`,
            diagnosticServices.length
              ? "Diagnostic support information"
              : "Focused clinic information",
          ].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-white p-5 text-sm font-semibold text-slate-900 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <Section
        eyebrow="About the clinic"
        title="Calm, practical heart-care guidance"
        intro={pageCopy.about}
      >
        <div className="grid gap-5 md:grid-cols-4">
          {pageCopy.approach.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-[0_16px_36px_rgba(15,23,42,0.05)]"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="slate"
        eyebrow="Services"
        title="Consultation and heart-care support"
        intro="Services are shown from local config only, so unconfirmed items can be removed cleanly after owner review."
      >
        {activeServices.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {activeServices.slice(0, 6).map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-600">
            Service details are awaiting owner confirmation.
          </div>
        )}
      </Section>

      <Section
        eyebrow="Why choose this clinic"
        title="Built around clear patient decisions"
        intro="The site keeps the first patient questions visible: what the clinic focuses on, where it is, when it is open, and how to contact it."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {pageCopy.whyChoose.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-white p-6 text-base leading-7 text-slate-700 shadow-[0_16px_36px_rgba(15,23,42,0.05)]"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="slate"
        eyebrow="Gallery"
        title="Real-photo-first clinic gallery"
        intro="Temporary local demo assets are used now and can be replaced with owner-approved clinic photos."
      >
        <GalleryGrid limit={3} />
        <Link
          href="/gallery"
          className="mt-8 inline-flex rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:border-teal-700 hover:text-teal-800"
        >
          View Gallery
        </Link>
      </Section>

      <Section
        eyebrow="Contact"
        title="Clear next step for patients"
        intro="Patients can check the area, timing, and phone details before calling or visiting."
      >
        <ContactPanel />
        <div className="mt-8 rounded-lg bg-navy p-6 text-white shadow-[0_20px_50px_rgba(11,31,51,0.22)]">
          <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-200">
                Contact clinic
              </p>
              <p className="mt-2 text-2xl font-semibold">
                {clinic.timings.days}, {clinic.timings.display}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {pageCopy.contactNote}
              </p>
            </div>
            {clinic.phone ? (
              <ButtonLink href={phoneHref} variant="primary">
                Call Clinic
              </ButtonLink>
            ) : (
              <ButtonLink href="/contact" variant="primary">
                Contact Clinic
              </ButtonLink>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
