import Image from "next/image";
import logo from "../public/brand/logo.jpg";
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M10 56V24L26 8l6 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <path
        d="M54 56V24L38 8L32 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center bg-navy text-ivory dark:bg-ivory dark:text-navy">
        <Image
          src={logo}
          alt="Logo"
          width={44}
          height={44}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="min-w-0 text-right">
        <span className="block text-lg font-semibold leading-none tracking-tight text-navy dark:text-ivory">مارو</span>
        <span className="mt-1 block font-display text-[11px] tracking-[0.28em] text-muted dark:text-stone">
          {compact ? "MARU" : "MARUSPAND"}
        </span>
      </span>
    </span>
  );
}
