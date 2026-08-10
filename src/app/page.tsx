import type { Metadata } from "next";
import { HopLogo } from "@/components/coming-soon/HopLogo";
import { SiteFooter } from "@/components/coming-soon/SiteFooter";
import { SocialLinks } from "@/components/coming-soon/SocialLinks";
import { WaitlistForm } from "@/components/coming-soon/WaitlistForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Hopcity Brew.co | Hyderabad’s Largest Rooftop Microbrewery",
  description:
    "Join the First Entry List for Hopcity Brew.co — Hyderabad’s largest rooftop microbrewery at Sarath City Capital Mall. 8 fresh beers crafted in-house.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hopcity Brew.co | Hyderabad’s Largest Rooftop Microbrewery",
    description:
      "8 Fresh Beers • Crafted In-House. Be among the first to experience Hopcity.",
    url: SITE.domain,
    type: "website",
    images: ["/brand/hopcity-logo.png"],
  },
};

export default function Home() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(116,194,116,0.12)_0%,_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(116,194,116,0.06)_0%,_transparent_50%)]" />

      <main className="relative z-10 flex w-full max-w-md flex-1 flex-col items-center justify-center text-center">
        <HopLogo />

        <div className="hop-badge mt-4 inline-flex items-center rounded-full px-3.5 py-1">
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.24em]">
            Coming Soon
          </span>
        </div>

        <h1 className="mt-4 text-[1.35rem] font-semibold leading-snug text-hop-white sm:text-2xl">
          {SITE.tagline}
        </h1>

        <p className="mt-2 text-sm font-medium tracking-wide text-[#85d985]">
          {SITE.supportingLine}
        </p>

        <section className="mt-7 w-full" aria-labelledby="entry-list-heading">
          <h2
            id="entry-list-heading"
            className="text-base font-semibold uppercase tracking-[0.14em] text-hop-white"
          >
            Join the First Entry List
          </h2>
          <p className="mt-1.5 text-sm text-hop-white/50">
            Be among the first to experience Hopcity.
          </p>
          <div className="mt-4">
            <WaitlistForm />
          </div>
        </section>

        <div className="mt-6 w-full">
          <SocialLinks />
        </div>

        <SiteFooter />
      </main>
    </div>
  );
}
