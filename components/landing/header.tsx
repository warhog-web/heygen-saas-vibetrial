import Link from "next/link";
import type { User } from "@supabase/supabase-js";

import { Button } from "@/components/ui/button";

import { UserMenu } from "./user-menu";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#footer", label: "Company" },
];

export function Header({ user }: { user: User | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[rgba(251,250,247,0.88)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-3">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#171412] text-sm font-semibold text-white">
            S
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-950">
            SceneFlow
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-600 transition hover:text-stone-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <UserMenu email={user.email ?? "Account"} />
          ) : (
            <Button
              asChild
              size="lg"
              className="h-10 rounded-full bg-[#f36b31] px-5 text-white hover:bg-[#da5c26]"
            >
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
