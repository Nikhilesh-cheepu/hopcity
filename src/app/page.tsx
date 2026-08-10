import type { Metadata } from "next";
import { HopLogo } from "@/components/coming-soon/HopLogo";
import { SiteFooter } from "@/components/coming-soon/SiteFooter";
import { SocialLinks } from "@/components/coming-soon/SocialLinks";
import { WaitlistForm } from "@/components/coming-soon/WaitlistForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Hopcity Brew.co | Hyderabad’s Largest Rooftop Microbrewery",
  description:
    "Follow Hopcity and join the First Entry List — Hyderabad’s largest rooftop microbrewery at Sarath City Capital Mall. 8 fresh beers crafted in-house.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hopcity Brew.co | Hyderabad’s Largest Rooftop Microbrewery",
    description:
      "8 Fresh Beers • Crafted In-House. Follow us and be among the first to experience Hopcity.",
    url: SITE.domain,
    type: "website",
    images: ["/brand/hopcity-logo.png"],
  },
};

export default function Home() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(116,194,116,0.14)_0%,_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(116,194,116,0.07)_0%,_transparent_50%)]" />

      <main className="relative z-10 flex w-full max-w-md flex-1 flex-col items-center justify-center text-center sm:max-w-lg">
        <div className="scale-[0.92] sm:scale-100">
          <HopLogo />
        </div>

        <div className="hop-badge mt-3 inline-flex items-center rounded-full px-3 py-0.5">
          <span className="text-[0.55rem] font-bold uppercase tracking-[0.24em]">
            Coming Soon
          </span>
        </div>

        <h1 className="mt-3 text-[1.2rem] font-semibold leading-snug text-hop-white sm:text-[1.55rem]">
          {SITE.tagline}
        </h1>

        <p className="mt-1.5 text-xs font-medium tracking-wide text-[#85d985] sm:text-sm">
          {SITE.supportingLine}
        </p>

        {/* Primary action for big screens / QR traffic: follow first */}
        <div className="mt-5 w-full">
          <SocialLinks />
        </div>

        <section
          className="mt-5 w-full rounded-2xl border border-white/8 bg-white/[0.02] px-3.5 py-3.5"
          aria-labelledby="entry-list-heading"
        >
          <h2
            id="entry-list-heading"
            className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-hop-white/85"
          >
            Join the First Entry List
          </h2>
          <p className="mt-1 text-[0.7rem] text-hop-white/40">
            Be among the first to experience Hopcity.
          </p>
          <div className="mt-2.5">
            <WaitlistForm />
          </div>
        </section>

        <SiteFooter />
      </main>
    </div>
  );
}
