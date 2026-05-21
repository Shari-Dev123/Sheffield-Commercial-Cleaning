import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { USPS } from "@/lib/content";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Choose GenX Group | Transparent, Reliable Cleaning" },
      { name: "description", content: "100% transparency, digital reports, flexible schedules, emergency cover. Discover why Yorkshire businesses choose GenX Group." },
      { property: "og:title", content: "Why Choose GenX Group" },
      { property: "og:description", content: "Seven promises we make on every job." },
      { property: "og:url", content: "/why-us" },
    ],
    links: [{ rel: "canonical", href: "/why-us" }],
  }),
  component: WhyPage,
});

function WhyPage() {
  return (
    <>
      <PageHero
        eyebrow="Why Choose Us"
        title="Seven promises. Zero excuses."
        subtitle="Cleaning shouldn't be a guessing game. Here's exactly what you can expect from GenX Group — on every site, on every clean."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {USPS.map((u, i) => {
            const Icon = (Icons as any)[u.icon] ?? Icons.Sparkles;
            return (
              <div key={u.title} className="relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm">
                <span className="absolute right-4 top-4 text-5xl font-bold text-muted/60 font-display">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{u.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{u.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <div className="bg-secondary py-20 text-secondary-foreground">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to experience the difference?</h2>
          <p className="mt-3 text-secondary-foreground/75">
            Join the Yorkshire businesses that trust GenX Group with their premises.
          </p>
          <Link to="/quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:-translate-y-0.5 transition-all">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
