import Link from "next/link";
import { SITE } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-5 w-full border-t border-white/6 pt-3 text-center">
      <nav
        aria-label="Footer"
        className="flex items-center justify-center gap-2.5 text-[0.6rem] text-hop-white/35"
      >
        <Link href="/about" className="transition hover:text-[#85d985]">
          About
        </Link>
        <span className="text-hop-white/15" aria-hidden>
          ·
        </span>
        <Link href="/privacy" className="transition hover:text-[#85d985]">
          Privacy Policy
        </Link>
      </nav>
      <p className="mt-2 text-[0.6rem] tracking-wide text-hop-white/40">{SITE.name}</p>
      <p className="mt-0.5 text-[0.55rem] leading-relaxed text-hop-white/25">
        {SITE.address.full}
      </p>
    </footer>
  );
}
