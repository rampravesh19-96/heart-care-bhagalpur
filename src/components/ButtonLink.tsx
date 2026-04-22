import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-teal-700 text-white shadow-[0_12px_28px_rgba(15,118,110,0.18)] hover:bg-teal-800 focus-visible:ring-teal-700",
  secondary:
    "border border-slate-300 bg-white text-slate-950 hover:border-teal-700 hover:bg-teal-50 hover:text-teal-900 focus-visible:ring-teal-700",
  dark: "bg-navy text-white shadow-[0_12px_28px_rgba(11,31,51,0.18)] hover:bg-slate-800 focus-visible:ring-navy",
  ghost:
    "text-slate-700 hover:bg-slate-100 hover:text-slate-950 focus-visible:ring-slate-400",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const isExternal = href.startsWith("tel:");
  const classes = `inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
