import { SITE } from "@/data/site";

const LINKS = [
  {
    id: "youtube" as const,
    label: "Subscribe on YouTube",
    short: "YouTube",
    href: SITE.social.youtube,
    accent: "border-[#FF0000]/50 bg-[#FF0000]/15 text-white hover:bg-[#FF0000]/25",
    glow: "shadow-[0_0_28px_rgba(255,0,0,0.22)]",
  },
  {
    id: "instagram" as const,
    label: "Follow on Instagram",
    short: "Instagram",
    href: SITE.social.instagram,
    accent:
      "border-[#E1306C]/50 bg-gradient-to-r from-[#833AB4]/25 via-[#E1306C]/20 to-[#F77737]/20 text-white hover:from-[#833AB4]/35 hover:via-[#E1306C]/30 hover:to-[#F77737]/30",
    glow: "shadow-[0_0_28px_rgba(225,48,108,0.22)]",
  },
  {
    id: "facebook" as const,
    label: "Follow on Facebook",
    short: "Facebook",
    href: SITE.social.facebook,
    accent: "border-[#1877F2]/50 bg-[#1877F2]/15 text-white hover:bg-[#1877F2]/25",
    glow: "shadow-[0_0_28px_rgba(24,119,242,0.22)]",
  },
];

export function SocialLinks() {
  return (
    <section aria-labelledby="follow-heading" className="w-full">
      <h2
        id="follow-heading"
        className="text-sm font-bold uppercase tracking-[0.18em] text-hop-white sm:text-base"
      >
        Follow Hopcity
      </h2>
      <p className="mt-1 text-xs text-hop-white/45 sm:text-sm">
        Tap to subscribe & stay first in line for the launch.
      </p>

      <nav aria-label="Follow Hopcity on social" className="mt-3 flex flex-col gap-2.5">
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-14 items-center justify-center gap-3 rounded-2xl border px-4 text-[0.95rem] font-bold tracking-wide transition active:scale-[0.98] sm:min-h-16 sm:text-lg ${link.accent} ${link.glow}`}
          >
            <SocialIcon id={link.id} />
            <span>{link.label}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

function SocialIcon({ id }: { id: (typeof LINKS)[number]["id"] }) {
  const className = "h-6 w-6 shrink-0 sm:h-7 sm:w-7";

  switch (id) {
    case "youtube":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        </svg>
      );
    case "facebook":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.09 16.09 2 14.89 2 12.31 2 10.5 3.57 10.5 6.83V9.5H8v4h2.5V22h3.5v-8.5z" />
        </svg>
      );
  }
}
