import Link from "next/link";

import { Button } from "@/components/ui/button";

const metrics = [
  { value: "4x", label: "faster launch prep" },
  { value: "12", label: "campaign variants per brief" },
  { value: "1", label: "shared review lane" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-[#171412] px-6 py-10 text-stone-50 shadow-[0_30px_100px_rgba(20,19,18,0.2)] sm:px-8 lg:px-10 lg:py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(244,114,53,0.22),transparent_28%),radial-gradient(circle_at_80%_16%,rgba(255,255,255,0.14),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))]" />
      <div className="relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="space-y-8">
          <div className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.34em] text-[#f7aa85]">
              AI video operations
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-white sm:text-6xl lg:text-[5.35rem]">
              Turn one campaign brief into launch-ready avatar videos.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-stone-300 sm:text-xl">
              SceneFlow gives growth, product, and lifecycle teams one operating layer
              for scripting, review, approvals, and channel-specific rollout.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-[#f36b31] px-6 text-white hover:bg-[#da5c26]"
            >
              <Link href="/signup">Start free</Link>
            </Button>
            <Link
              href="#pricing"
              className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-300 transition hover:text-white"
            >
              See pricing
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {metrics.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.5rem] border border-white/10 bg-white/6 p-4"
              >
                <div className="text-3xl font-semibold tracking-[-0.05em] text-white">
                  {item.value}
                </div>
                <div className="mt-2 text-sm text-stone-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[440px] rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-5 sm:p-6">
          <div className="absolute inset-5 rounded-[1.75rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(244,114,53,0.18),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]" />
          <div className="relative flex h-full flex-col gap-5">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#f4efe6] p-5 text-stone-950 shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
              <div className="flex items-start justify-between gap-4 border-b border-stone-300/70 pb-4">
                <div className="space-y-2">
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-stone-500">
                    Campaign brief
                  </p>
                  <h2 className="text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.04em]">
                    Product update rollout
                  </h2>
                </div>
                <div className="rounded-full bg-[#171412] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white">
                  Ready
                </div>
              </div>

              <div className="mt-4 grid gap-3">
                {[
                  {
                    title: "Lifecycle email cut",
                    note: "Retention-focused update for existing users",
                  },
                  {
                    title: "Feature launch teaser",
                    note: "Short-form promo for outbound and paid",
                  },
                  {
                    title: "CSM onboarding explainer",
                    note: "Enablement version for customer-facing teams",
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-[auto_1fr] gap-3 rounded-[1rem] border border-stone-200 bg-white px-4 py-3"
                  >
                    <div className="mt-0.5 inline-flex size-7 items-center justify-center rounded-full bg-stone-100 text-[0.68rem] font-semibold text-stone-500">
                      0{index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-stone-900">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-stone-500">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-stone-400">
                  Review lane
                </p>
                <p className="mt-3 text-base font-medium leading-6 text-white">
                  Script, avatar, CTA, and channel metadata approved in one pass.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-[#f36b31]/30 bg-[#f36b31]/12 p-4">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#f7aa85]">
                  Distribution
                </p>
                <p className="mt-3 text-base font-medium leading-6 text-white">
                  Ship polished variants across product, lifecycle, support, and paid.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
