import Link from "next/link";
import { SITE } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-8 w-full border-t border-white/8 pt-5 text-center">
      <nav
        aria-label="Footer"
        className="flex items-center justify-center gap-4 text-[0.7rem] text-hop-white/45"
      >
        <Link href="/about" className="transition hover:text-[#85d985]">
          About
        </Link>
        <span className="text-hop-white/20" aria-hidden>
          ·
        </span>
        <Link href="/privacy" className="transition hover:text-[#85d985]">
          Privacy Policy
        </Link>
      </nav>
      <p className="mt-3 text-[0.7rem] font-medium tracking-wide text-hop-white/55">
        {SITE.name}
      </p>
      <p className="mt-1 text-[0.65rem] leading-relaxed text-hop-white/30">
        {SITE.address.full}
      </p>
    </footer>
  );
}
