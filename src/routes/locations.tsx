import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { LOCATIONS } from "@/lib/content";
import { ArrowRight, MapPin } from "lucide-react";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Cleaning Locations Across Yorkshire | GenX Group" },
      { name: "description", content: "GenX Group delivers commercial cleaning in Sheffield, Leeds, York, Bradford, Huddersfield, Wakefield and Doncaster." },
      { property: "og:title", content: "Our Yorkshire Locations" },
      { property: "og:description", content: "Cleaning services across all major Yorkshire cities." },
    ],
    links: [{ rel: "canonical", href: "/locations" }],
  }),
  component: LocationsLayout,
});

function LocationsLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId === "/locations/$slug");
  if (isChild) return <Outlet />;
  return <LocationsIndex />;
}

function LocationsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Cleaning services across Yorkshire."
        subtitle="From our Sheffield base, our teams deliver reliable commercial cleaning across every major Yorkshire city."
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((l) => (
            <Link
              key={l.slug}
              to="/locations/$slug"
              params={{ slug: l.slug }}
              className="group rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{l.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{l.blurb}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                Cleaning in {l.name} <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
