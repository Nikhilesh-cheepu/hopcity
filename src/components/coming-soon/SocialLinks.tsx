import { SITE } from "@/data/site";

const LINKS = [
  {
    id: "youtube" as const,
    label: "YouTube",
    href: SITE.social.youtube,
    ring: "border-[#FF0000]/45 hover:border-[#FF0000]/70 hover:bg-[#FF0000]/15",
    glow: "hover:shadow-[0_0_24px_rgba(255,0,0,0.35)]",
  },
  {
    id: "instagram" as const,
    label: "Instagram",
    href: SITE.social.instagram,
    ring: "border-[#E1306C]/45 hover:border-[#E1306C]/70 hover:bg-[#E1306C]/15",
    glow: "hover:shadow-[0_0_24px_rgba(225,48,108,0.35)]",
  },
  {
    id: "facebook" as const,
    label: "Facebook",
    href: SITE.social.facebook,
    ring: "border-[#1877F2]/45 hover:border-[#1877F2]/70 hover:bg-[#1877F2]/15",
    glow: "hover:shadow-[0_0_24px_rgba(24,119,242,0.35)]",
  },
];

export function SocialLinks() {
  return (
    <section aria-labelledby="follow-heading" className="w-full">
      <h2
        id="follow-heading"
        className="text-sm font-bold uppercase tracking-[0.18em] text-hop-white"
      >
        Follow Hopcity
      </h2>
      <p className="mt-1 text-xs text-hop-white/45">
        Stay close — launch drops, invites & first looks.
      </p>

      <nav
        aria-label="Follow Hopcity on social"
        className="mt-3 grid grid-cols-3 gap-2.5"
      >
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex min-h-[5.5rem] flex-col items-center justify-center gap-2 rounded-2xl border bg-white/[0.03] px-2 py-3 text-hop-white transition active:scale-[0.97] ${link.ring} ${link.glow}`}
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/5 transition group-hover:scale-105">
              <SocialIcon id={link.id} />
            </span>
            <span className="text-[0.7rem] font-semibold tracking-wide">{link.label}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

function SocialIcon({ id }: { id: (typeof LINKS)[number]["id"] }) {
  const className = "h-7 w-7";

  switch (id) {
    case "youtube":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#FF0000" aria-hidden>
          <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="url(#ig)" aria-hidden>
          <defs>
            <linearGradient id="ig" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F77737" />
              <stop offset="50%" stopColor="#E1306C" />
              <stop offset="100%" stopColor="#833AB4" />
            </linearGradient>
          </defs>
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        </svg>
      );
    case "facebook":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#1877F2" aria-hidden>
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.09 16.09 2 14.89 2 12.31 2 10.5 3.57 10.5 6.83V9.5H8v4h2.5V22h3.5v-8.5z" />
        </svg>
      );
  }
}
