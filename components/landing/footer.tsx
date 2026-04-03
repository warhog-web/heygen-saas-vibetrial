import Link from "next/link";

const footerLinks = [
  {
    title: "Product",
    links: [
      { href: "#features", label: "Features" },
      { href: "#pricing", label: "Pricing" },
      { href: "/signup", label: "Sign up" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/login", label: "Login" },
      { href: "/forgot-password", label: "Reset password" },
      { href: "/", label: "Home" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "#footer", label: "Support" },
      { href: "#footer", label: "Privacy" },
      { href: "#footer", label: "Terms" },
    ],
  },
];

function SocialIcon({
  href,
  label,
  path,
}: {
  href: string;
  label: string;
  path: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-stone-200 transition hover:border-white/20 hover:bg-white/10"
    >
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d={path} />
      </svg>
    </Link>
  );
}

export function Footer() {
  return (
    <footer
      id="footer"
      className="mt-10 rounded-[2rem] bg-[#171412] px-6 py-8 text-stone-50 shadow-[0_20px_70px_rgba(20,19,18,0.16)] sm:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#f36b31] text-sm font-semibold text-white">
              S
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              SceneFlow
            </span>
          </div>
          <p className="max-w-sm text-sm leading-7 text-stone-300">
            The operating layer for teams turning campaign briefs into consistent,
            approved, channel-ready avatar videos.
          </p>
          <div className="flex items-center gap-3">
            <SocialIcon
              href="https://x.com"
              label="X"
              path="M18.244 2H21l-6.56 7.494L22.155 22h-6.04l-4.73-6.185L5.97 22H3.21l7.017-8.015L2 2h6.195l4.276 5.647zM17.277 20h1.527L7.365 3.894H5.727z"
            />
            <SocialIcon
              href="https://www.linkedin.com"
              label="LinkedIn"
              path="M6.94 8.5H3.56V20h3.38zM5.25 3A1.96 1.96 0 0 0 3.3 4.97 1.95 1.95 0 0 0 5.2 6.94h.03a1.96 1.96 0 1 0 .02-3.92zM20.7 12.57c0-3.2-1.7-4.69-3.98-4.69-1.84 0-2.66 1.01-3.12 1.72V8.5h-3.37c.04.72 0 11.5 0 11.5h3.37v-6.42c0-.34.03-.68.13-.92.27-.67.89-1.37 1.93-1.37 1.36 0 1.9 1.03 1.9 2.54V20H21s.05-6.55.05-7.43z"
            />
            <SocialIcon
              href="https://github.com"
              label="GitHub"
              path="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.18-3.2.7-3.88-1.36-3.88-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.76 2.67 1.25 3.32.96.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.07 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.6.23 2.78.11 3.07.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.27 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5"
            />
          </div>
        </div>

        {footerLinks.map((group) => (
          <div key={group.title} className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-400">
              {group.title}
            </h3>
            <div className="grid gap-2">
              {group.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-stone-300 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-white/10 pt-5 text-sm text-stone-400">
        © 2026 SceneFlow. All rights reserved.
      </div>
    </footer>
  );
}
