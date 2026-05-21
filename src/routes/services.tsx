import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { SERVICES } from "@/lib/content";
import * as Icons from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Cleaning Services in Yorkshire | GenX Group" },
      { name: "description", content: "Commercial cleaning, window cleaning, pest control, washroom hygiene, janitorial supplies, and carpet cleaning across Yorkshire." },
      { property: "og:title", content: "Our Cleaning Services" },
      { property: "og:description", content: "Tailored cleaning programmes for every Yorkshire premises." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesLayout,
});

function ServicesLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId === "/services/$slug");
  if (isChild) return <Outlet />;
  return <ServicesIndex />;
}

function ServicesIndex() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Cleaning programmes built around your premises."
        subtitle="From commercial cleaning to pest control, washroom hygiene, and janitorial supplies — one trusted Yorkshire partner."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => {
            const Icon = (Icons as any)[s.icon] ?? Icons.Sparkles;
            return (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group relative flex gap-5 rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
              >
                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {["Trained, vetted cleaners", "Digital report after every visit", "Flexible scheduling"].map((b) => (
                      <li key={b} className="flex items-start gap-2 text-foreground/75">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {b}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section className="py-0 pb-20">
        <div className="rounded-3xl bg-secondary px-8 py-12 text-center text-secondary-foreground sm:px-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Don't see your premises listed?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-secondary-foreground/75">
            We design custom cleaning programmes for almost any commercial setting. Tell us what you need.
          </p>
          <Link to="/quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:-translate-y-0.5 transition-all">
            Request a Custom Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
