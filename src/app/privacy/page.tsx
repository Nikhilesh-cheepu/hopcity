import type { Metadata } from "next";
import Link from "next/link";
import { HopLogo } from "@/components/coming-soon/HopLogo";
import { SiteFooter } from "@/components/coming-soon/SiteFooter";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Hopcity Brew.co",
  description:
    "How Hopcity Brew.co collects and uses First Entry List details such as name and mobile number for launch updates and customer communication.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-[100dvh] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(116,194,116,0.1)_0%,_transparent_50%)]" />

      <div className="relative z-10 mx-auto w-full max-w-lg">
        <header className="flex flex-col items-center text-center">
          <Link href="/" aria-label="Hopcity Brew.co home">
            <HopLogo />
          </Link>
          <p className="hop-text-brand mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.24em]">
            Legal
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-hop-white">Privacy Policy</h1>
          <p className="mt-2 text-sm text-hop-white/40">Last updated: August 2026</p>
        </header>

        <article className="mt-8 space-y-5 text-left text-[0.95rem] leading-relaxed text-hop-white/70">
          <p>
            This Privacy Policy explains how {SITE.name} (“Hopcity”, “we”, “us”) handles
            information collected through our website at hopcitybrew.co.
          </p>

          <section>
            <h2 className="mb-2 text-base font-semibold text-hop-white">
              Information we collect
            </h2>
            <p>
              Through the First Entry List registration form, Hopcity may collect:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Name</li>
              <li>Mobile Number</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-hop-white">
              How we use your information
            </h2>
            <p>
              These details may be used for Hopcity launch information, updates,
              reservations, experiences, and relevant customer communication related to
              Hopcity Brew.co.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-hop-white">
              Sharing
            </h2>
            <p>
              We do not sell your personal information. We may share information with
              service providers who help us operate our website or communications, only as
              needed to deliver those services.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-hop-white">
              Requests & opting out
            </h2>
            <p>
              If you would like us to delete your First Entry List details, or if you no
              longer wish to receive future communications from Hopcity, please contact us
              at{" "}
              <a
                href={`tel:+91${SITE.privacyContact.mobile}`}
                className="text-[#85d985] underline-offset-2 hover:underline"
              >
                {SITE.privacyContact.mobile}
              </a>{" "}
              ({SITE.privacyContact.name}) and we will assist you.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-hop-white">
              Updates to this policy
            </h2>
            <p>
              We may update this Privacy Policy as Hopcity grows. The latest version will
              always be available on this page.
            </p>
          </section>
        </article>

        <div className="mt-8 text-center">
          <Link href="/" className="text-sm text-[#85d985] hover:underline">
            ← Back to home
          </Link>
        </div>

        <SiteFooter />
      </div>
    </div>
  );
}
