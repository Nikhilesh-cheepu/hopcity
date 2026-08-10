import type { Metadata } from "next";
import Link from "next/link";
import { HopLogo } from "@/components/coming-soon/HopLogo";
import { SiteFooter } from "@/components/coming-soon/SiteFooter";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Hopcity Brew.co | Rooftop Microbrewery in Hyderabad",
  description:
    "Discover Hopcity Brew.co, Hyderabad’s largest rooftop microbrewery at Sarath City Capital Mall, featuring fresh in-house craft beers, global beer styles and curated food pairings.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Hopcity Brew.co | Rooftop Microbrewery in Hyderabad",
    description:
      "Hyderabad’s largest rooftop microbrewery at Sarath City Capital Mall — fresh craft beer brewed in-house.",
    url: `${SITE.domain}/about`,
    type: "website",
    images: ["/brand/hopcity-logo.png"],
  },
};

export default function AboutPage() {
  const beerList = `${SITE.beers.slice(0, -1).join(", ")}, and ${SITE.beers.at(-1)}`;
  const inspirationList = `${SITE.inspirations.slice(0, -1).join(", ")}, and ${SITE.inspirations.at(-1)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Brewery", "LocalBusiness"],
    name: SITE.name,
    alternateName: SITE.legalName,
    description:
      "Hyderabad’s largest rooftop microbrewery serving fresh craft beer brewed in-house at Sarath City Capital Mall.",
    url: SITE.domain,
    image: `${SITE.domain}/brand/hopcity-logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    servesCuisine: "Craft beer",
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
  };

  return (
    <div className="relative min-h-[100dvh] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(116,194,116,0.1)_0%,_transparent_50%)]" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative z-10 mx-auto w-full max-w-lg">
        <header className="flex flex-col items-center text-center">
          <Link href="/" aria-label="Hopcity Brew.co home">
            <HopLogo />
          </Link>
          <p className="hop-text-brand mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.24em]">
            About
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-hop-white">
            Rooftop Microbrewery in Hyderabad
          </h1>
        </header>

        <article className="mt-8 space-y-5 text-left text-[0.95rem] leading-relaxed text-hop-white/70">
          <p>
            <strong className="font-medium text-hop-white">{SITE.name}</strong> is
            Hyderabad’s Largest Rooftop Microbrewery — a craft beer destination on the{" "}
            {SITE.address.line1} of {SITE.address.line2}, Hyderabad. We’re building a place
            for freshly brewed beer, easy evenings, and brewery experiences that feel
            local and considered.
          </p>

          <p>
            Our beers are crafted in-house, with styles inspired by {inspirationList}. The
            current range includes {beerList}.
          </p>

          <p>
            Whether you’re looking for craft beer in Hyderabad, a rooftop microbrewery
            visit, or thoughtfully paired beer and food, Hopcity is designed around fresh
            pours and a welcoming hospitality experience at Sarath City Capital Mall.
          </p>

          <p>
            Join the First Entry List on our homepage to be among the first guests when we
            open — and follow Hopcity for launch updates.
          </p>
        </article>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="hop-btn-primary inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-sm font-bold uppercase tracking-[0.12em]"
          >
            Join the First Entry List
          </Link>
        </div>

        <SiteFooter />
      </div>
    </div>
  );
}
