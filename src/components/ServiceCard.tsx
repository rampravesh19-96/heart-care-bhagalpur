import type { ClinicService } from "@/content/services";

export function ServiceCard({ service }: { service: ClinicService }) {
  return (
    <article className="group rounded-lg border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition hover:border-teal-200">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-teal-50 text-sm font-bold text-teal-800 ring-1 ring-teal-100">
        {service.title.slice(0, 2).toUpperCase()}
      </div>
      <h3 className="text-xl font-semibold text-slate-950">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{service.summary}</p>
      <p className="mt-4 text-sm leading-6 text-slate-500">{service.detail}</p>
      {service.diagnostic && (
        <p className="mt-5 inline-flex rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
          Diagnostic support
        </p>
      )}
    </article>
  );
}
