"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clinic } from "@/content/clinic";
import { navigation } from "@/content/navigation";
import { ButtonLink } from "./ButtonLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const phoneHref = clinic.phone
    ? `tel:${clinic.phone.replace(/[^\d+]/g, "")}`
    : "";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm shadow-slate-950/[0.03] backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-lg font-semibold text-white shadow-sm">
            HC
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-teal-700">
              {clinic.shortName}
            </span>
            <span className="block text-base font-semibold text-slate-950">
              {clinic.doctorName}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {clinic.phone && (
            <ButtonLink href={phoneHref} variant="dark">
              Call Clinic
            </ButtonLink>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-900 shadow-sm lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="h-0.5 w-5 bg-current shadow-[0_6px_0_currentColor,0_-6px_0_currentColor]" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-20 z-50 bg-slate-950/75 backdrop-blur-sm lg:hidden">
          <div className="ml-auto flex h-[calc(100vh-5rem)] w-full max-w-sm flex-col bg-white p-5 shadow-2xl">
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                  {clinic.shortName}
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-950">
                  {clinic.area}
                </p>
              </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-slate-300 text-2xl leading-none text-slate-900"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            </div>
            <nav className="grid gap-2" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 text-base font-semibold text-slate-900 hover:bg-slate-100"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto grid gap-3 border-t border-slate-200 pt-5">
              <p className="text-sm leading-6 text-slate-600">
                {clinic.timings.days}: {clinic.timings.display}
              </p>
              <ButtonLink href="/contact" variant="primary" className="w-full">
                Contact Clinic
              </ButtonLink>
              {clinic.phone && (
                <ButtonLink
                  href={phoneHref}
                  variant="secondary"
                  className="w-full"
                >
                  Call Clinic
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
