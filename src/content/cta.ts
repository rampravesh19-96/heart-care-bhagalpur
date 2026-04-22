import { clinic, contactLinks } from "./clinic";

export const primaryCta = {
  label: "View Services",
  href: "/services",
};

export const secondaryCta = {
  label: "Contact Clinic",
  href: "/contact",
};

export const phoneCta = clinic.phone
  ? {
      label: "Call Now",
      href: contactLinks.phoneHref,
    }
  : null;
