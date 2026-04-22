import Link from "next/link";
import { clinic } from "@/content/clinic";
import { navigation } from "@/content/navigation";

export function Footer() {
  return (
    <footer className="border-t border-slate-900 bg-navy px-5 pb-28 pt-14 text-white sm:px-6 lg:px-8 lg:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.3fr_0.7fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-200">
            {clinic.shortName}
          </p>
          <h2 className="mt-3 text-2xl font-semibold">{clinic.name}</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            Heart-care clinic information for patients visiting Adampur,
            Bhagalpur. Final clinic details can be updated after owner
            confirmation.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Pages</p>
          <div className="mt-4 grid gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="text-sm leading-6 text-slate-300">
          <p className="font-semibold text-white">Visit</p>
          <p className="mt-4">{clinic.addressSignal}</p>
          <p className="mt-3">
            {clinic.timings.days}: {clinic.timings.display}
          </p>
          {clinic.phone && (
            <a
              className="mt-3 inline-flex font-semibold text-teal-100 transition hover:text-white"
              href={`tel:${clinic.phone.replace(/[^\d+]/g, "")}`}
            >
              {clinic.phoneLabel}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
