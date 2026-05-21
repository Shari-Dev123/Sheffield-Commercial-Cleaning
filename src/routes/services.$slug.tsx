import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { SERVICES, LOCATIONS } from "@/lib/content";
import * as Icons from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return {};
    return {
      meta: [
        { title: `${s.title} in Yorkshire | GenX Group` },
        { name: "description", content: s.blurb },
        { property: "og:title", content: `${s.title} — GenX Group` },
        { property: "og:description", content: s.blurb },
      ],
      links: [{ rel: "canonical", href: `/services/${s.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <h1 className="text-3xl font-bold">Service not found</h1>
      <Link to="/services" className="mt-6 inline-block text-primary">← Back to all services</Link>
    </div>
  ),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const Icon = (Icons as any)[service.icon] ?? Icons.Sparkles;
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} subtitle={service.blurb} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icon className="h-8 w-8" />
            </div>
            <p className="mt-6 text-lg text-foreground/80">{service.long}</p>

            <h2 className="mt-12 text-2xl font-bold">What's included</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((d: string) => (
                <li key={d} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-foreground/80">{d}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-2xl font-bold">Available across Yorkshire</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {LOCATIONS.map((l) => (
                <Link
                  key={l.slug}
                  to="/locations/$slug"
                  params={{ slug: l.slug }}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/75 hover:border-primary/40 hover:text-primary"
                >
                  {l.name}
                </Link>
              ))}
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground">
              <h3 className="text-lg font-semibold">Get a free quote</h3>
              <p className="mt-2 text-sm text-secondary-foreground/70">
                Tell us about your premises and we'll respond within 24 hours.
              </p>
              <Link to="/quote" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold">Other services</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link to="/services/$slug" params={{ slug: o.slug }} className="text-foreground/75 hover:text-primary">
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
