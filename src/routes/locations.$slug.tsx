import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { LOCATIONS, SERVICES, SECTORS } from "@/lib/content";
import * as Icons from "lucide-react";
import { ArrowRight, MapPin, Phone, Clock } from "lucide-react";

export const Route = createFileRoute("/locations/$slug")({
  loader: ({ params }) => {
    const location = LOCATIONS.find((l) => l.slug === params.slug);
    if (!location) throw notFound();
    return { location };
  },
  head: ({ loaderData }) => {
    const l = loaderData?.location;
    if (!l) return {};
    return {
      meta: [
        { title: `Commercial Cleaning in ${l.name} | GenX Group` },
        { name: "description", content: `Reliable commercial cleaning, office cleaning, and deep cleans in ${l.name}. ${l.blurb}` },
        { property: "og:title", content: `Cleaning Services in ${l.name}` },
        { property: "og:description", content: l.blurb },
      ],
      links: [{ rel: "canonical", href: `/locations/${l.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <h1 className="text-3xl font-bold">Location not found</h1>
      <Link to="/locations" className="mt-6 inline-block text-primary">← Back to all locations</Link>
    </div>
  ),
  component: LocationDetail,
});

function LocationDetail() {
  const { location } = Route.useLoaderData();

  return (
    <>
      <PageHero
        eyebrow={`${location.name}, Yorkshire`}
        title={`Commercial cleaning services in ${location.name}.`}
        subtitle={location.blurb}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-2xl font-bold">Services we deliver in {location.name}</h2>
            <p className="mt-3 text-muted-foreground">
              Whether you run an office, a warehouse, an Airbnb portfolio, or a healthcare practice in {location.name}, GenX Group has a tailored cleaning programme for you.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {SERVICES.map((s) => {
                const Icon = (Icons as any)[s.icon] ?? Icons.Sparkles;
                return (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/40"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{s.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{s.blurb}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <h2 className="mt-14 text-2xl font-bold">Sectors we serve in {location.name}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {SECTORS.map((s) => (
                <span key={s.slug} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/75">
                  {s.title}
                </span>
              ))}
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground">
              <h3 className="text-lg font-semibold">Cleaning in {location.name}?</h3>
              <p className="mt-2 text-sm text-secondary-foreground/70">
                Free site visits and a tailored quote within 24 hours.
              </p>
              <Link to="/quote" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-foreground/80"><Phone className="h-4 w-4 text-primary" /> +44 7300 037877</div>
              <div className="flex items-center gap-2 text-foreground/80"><Clock className="h-4 w-4 text-primary" /> Evening & weekend slots</div>
              <div className="flex items-center gap-2 text-foreground/80"><MapPin className="h-4 w-4 text-primary" /> Covering all of {location.name}</div>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold">Other locations</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {LOCATIONS.filter((l) => l.slug !== location.slug).slice(0, 5).map((l) => (
                  <li key={l.slug}>
                    <Link to="/locations/$slug" params={{ slug: l.slug }} className="text-foreground/75 hover:text-primary">
                      Cleaning in {l.name}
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
