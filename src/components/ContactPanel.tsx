import { clinic } from "@/content/clinic";
import { ButtonLink } from "./ButtonLink";

export function ContactPanel() {
  const phoneHref = clinic.phone
    ? `tel:${clinic.phone.replace(/[^\d+]/g, "")}`
    : "";

  return (
    <div className="grid gap-5 md:grid-cols-3">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-700">
          Location
        </p>
        <h3 className="mt-3 text-xl font-semibold text-slate-950">
          {clinic.area}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {clinic.addressSignal}
        </p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-700">
          Timings
        </p>
        <h3 className="mt-3 text-xl font-semibold text-slate-950">
          {clinic.timings.days}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {clinic.timings.display}
        </p>
        <p className="mt-4 rounded-md bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
          Morning and evening clinic hours
        </p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-700">
          Phone
        </p>
        <h3 className="mt-3 text-xl font-semibold text-slate-950">
          {clinic.phone ? clinic.phoneLabel : "To be confirmed"}
        </h3>
        {clinic.phone && (
          <ButtonLink href={phoneHref} className="mt-5 w-full">
            Call Clinic
          </ButtonLink>
        )}
        {!clinic.phone && (
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Add the confirmed phone number in clinic config to show call buttons.
          </p>
        )}
      </div>
    </div>
  );
}
