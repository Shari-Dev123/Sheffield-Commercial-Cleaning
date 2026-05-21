import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { Star, Quote, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials | GenX Group Cleaning Reviews" },
      { name: "description", content: "Read what Yorkshire businesses say about GenX Group's commercial cleaning services." },
      { property: "og:title", content: "Testimonials — GenX Group" },
      { property: "og:description", content: "Real reviews from Yorkshire businesses." },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

const REVIEWS = [
  { quote: "GenX transformed our office cleaning. The digital reports give us total peace of mind — we know exactly what was done.", name: "Sarah Jenkins", role: "Operations Manager", company: "Sheffield" },
  { quote: "Their evening team is brilliant. We never see them, but every morning the warehouse is spotless. Genuinely reliable.", name: "Mark Davies", role: "Logistics Director", company: "Rotherham" },
  { quote: "Best Airbnb cleaning service I've used in Yorkshire. Quick turnovers, hotel-standard finish, and no excuses.", name: "Priya Kaur", role: "Airbnb Host", company: "Leeds" },
  { quote: "Quality inspections actually mean something here. The supervisor catches things before we even notice.", name: "James O'Connor", role: "Facilities Manager", company: "Doncaster" },
  { quote: "We had an emergency clean needed on a Sunday — GenX had a team on-site in two hours. Lifesavers.", name: "Lauren Patel", role: "Hostel Owner", company: "Sheffield" },
  { quote: "Transparent pricing was the dealbreaker. No hidden fees, no surprises on the invoice. Just honest work.", name: "Tom Whitaker", role: "Office Manager", company: "Barnsley" },
];

function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Trusted by businesses across Yorkshire."
        subtitle="From corporate offices to hostels and Airbnbs — hear directly from the clients who rely on GenX Group."
      />

      <Section>
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
              <Quote className="h-7 w-7 text-primary/30" />
              <blockquote className="mt-3 text-foreground/85">"{r.quote}"</blockquote>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <figcaption>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role} · {r.company}</p>
                </figcaption>
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </Section>

      <Section className="pt-0 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Become our next happy client</h2>
        <Link to="/quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:-translate-y-0.5 transition-all">
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </Section>
    </>
  );
}
