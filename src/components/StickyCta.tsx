import { clinic } from "@/content/clinic";
import { ButtonLink } from "./ButtonLink";

export function StickyCta() {
  const phoneHref = clinic.phone
    ? `tel:${clinic.phone.replace(/[^\d+]/g, "")}`
    : "";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/96 p-3 shadow-[0_-12px_34px_rgba(15,23,42,0.14)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <ButtonLink href="/contact" variant="secondary" className="w-full px-3">
          Contact
        </ButtonLink>
        {clinic.phone ? (
          <ButtonLink
            href={phoneHref}
            variant="primary"
            className="w-full px-3"
          >
            Call Clinic
          </ButtonLink>
        ) : (
          <ButtonLink href="/services" variant="primary" className="w-full px-3">
            Services
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
