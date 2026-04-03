import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: "01",
    title: "Brief-to-script system",
    description:
      "Capture tone, offer, audience, and CTA rules once so every new video starts from a stable structure.",
  },
  {
    icon: "02",
    title: "Role-specific variants",
    description:
      "Generate tailored cuts for growth, product marketing, lifecycle, support, and enablement without rebuilding the workflow.",
  },
  {
    icon: "03",
    title: "Central review lane",
    description:
      "Keep script edits, avatar selection, legal review, and publishing decisions in one approval chain.",
  },
  {
    icon: "04",
    title: "Reusable launch kits",
    description:
      "Save winning campaign structures and reuse them for releases, onboarding, win-back, and customer education.",
  },
  {
    icon: "05",
    title: "Publishing context",
    description:
      "Track which cut is intended for email, product announcements, paid social, or support updates before export.",
  },
  {
    icon: "06",
    title: "Operational visibility",
    description:
      "See what is queued, approved, blocked, or already shipped so weekly production does not disappear into spreadsheets.",
  },
];

export function Features() {
  return (
    <section id="features" className="grid gap-8 py-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#b4542f]">
          Features
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.05em] text-stone-950 sm:text-5xl">
          Built for teams shipping video programs, not one-off experiments.
        </h2>
        <p className="max-w-2xl text-base leading-7 text-stone-600">
          The product is designed around repeatable operations: structured input,
          visible review state, and clean handoff into distribution.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="rounded-[1.75rem] border border-stone-200 bg-white py-0 shadow-[0_14px_40px_rgba(25,25,25,0.05)]"
          >
            <CardHeader className="gap-4 px-6 pt-6">
              <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#171412] text-sm font-semibold tracking-[0.14em] text-white">
                {feature.icon}
              </div>
              <CardTitle className="text-xl font-semibold tracking-[-0.03em] text-stone-950">
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 text-sm leading-7 text-stone-600">
              {feature.description}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
