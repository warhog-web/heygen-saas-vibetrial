import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "For individual exploration and proof-of-concept workflows.",
    features: ["1 workspace", "Basic scripting flow", "Up to 3 active launches"],
    cta: "Get started",
    href: "/signup",
    featured: false,
  },
  {
    name: "Pro",
    price: "$49",
    description: "For lean teams running weekly avatar video programs.",
    features: ["Unlimited launches", "Shared review lanes", "Reusable rollout templates"],
    cta: "Start Pro",
    href: "/signup",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For larger teams needing approvals, governance, and support.",
    features: ["Advanced permissions", "Priority onboarding", "Custom rollout structure"],
    cta: "Talk to sales",
    href: "/signup",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="grid gap-8 py-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#b4542f]">
          Pricing
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.05em] text-stone-950 sm:text-5xl">
          Start simple, then scale into a shared operating model.
        </h2>
        <p className="max-w-2xl text-base leading-7 text-stone-600">
          Every plan includes the core workflow for scripting, review, and rollout. The
          difference is how much collaboration and governance your team needs.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {tiers.map((tier) => (
          <Card
            key={tier.name}
            className={[
              "rounded-[1.9rem] border py-0",
              tier.featured
                ? "border-[#f36b31]/40 bg-[#171412] text-stone-50 shadow-[0_28px_80px_rgba(20,19,18,0.18)]"
                : "border-stone-200 bg-white shadow-[0_14px_40px_rgba(25,25,25,0.05)]",
            ].join(" ")}
          >
            <CardHeader className="px-6 pt-6">
              <div className="flex items-center justify-between gap-3">
                <CardTitle
                  className={tier.featured ? "text-2xl text-white" : "text-2xl text-stone-950"}
                >
                  {tier.name}
                </CardTitle>
                {tier.featured ? (
                  <span className="rounded-full bg-[#f36b31] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                    Recommended
                  </span>
                ) : null}
              </div>
              <div className={tier.featured ? "text-stone-300" : "text-stone-600"}>
                {tier.description}
              </div>
            </CardHeader>

            <CardContent className="px-6">
              <div className={tier.featured ? "text-white" : "text-stone-950"}>
                <span className="text-5xl font-semibold tracking-[-0.05em]">{tier.price}</span>
                {tier.price !== "Custom" ? (
                  <span className={tier.featured ? "ml-2 text-stone-400" : "ml-2 text-stone-500"}>
                    / month
                  </span>
                ) : null}
              </div>

              <ul className="mt-6 grid gap-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className={tier.featured ? "text-sm text-stone-300" : "text-sm text-stone-600"}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="px-6 pb-6 pt-2">
              <Button
                asChild
                size="lg"
                variant={tier.featured ? "default" : "outline"}
                className={
                  tier.featured
                    ? "h-11 w-full rounded-full bg-[#f36b31] text-white hover:bg-[#da5c26]"
                    : "h-11 w-full rounded-full border-stone-300 bg-white text-stone-950 hover:bg-stone-50"
                }
              >
                <Link href={tier.href}>{tier.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
