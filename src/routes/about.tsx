import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { CheckCircle2, Target, Heart, Sparkles, ArrowRight } from "lucide-react";
import team from "@/assets/about-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About GenX Group | Sheffield Commercial Cleaning" },
      { name: "description", content: "Learn how GenX Group brings transparency and consistency to commercial cleaning across Sheffield and Yorkshire." },
      { property: "og:title", content: "About GenX Group" },
      { property: "og:description", content: "Sheffield-built, Yorkshire-trusted commercial cleaning." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A cleaning company built on transparency."
        subtitle="GenX Group is a Sheffield-based commercial cleaning company serving businesses across Yorkshire. We exist to make professional cleaning simple, accountable, and consistent."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
            <img src={team} alt="GenX Group team" className="h-full w-full object-cover" loading="lazy" width={1400} height={1000} />
          </div>
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Our story</h2>
            <p className="mt-4 text-muted-foreground">
              GenX Group was founded with one frustration in mind: cleaning companies
              that disappear after the job is done. No reports. No accountability.
              No way to know what was actually cleaned.
            </p>
            <p className="mt-4 text-muted-foreground">
              We built GenX differently. Every clean is documented with photos. Every
              site is audited. Every cleaner is trained, vetted, and uniformed. The
              result: a cleaning partner that earns its place on your supplier list.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Founded in Sheffield, serving all of Yorkshire",
                "DBS-checked, fully insured cleaners",
                "Dedicated supervisors on every contract",
                "Eco-conscious products and methods",
              ].map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-foreground/80">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <div className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">What we stand for</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: "Transparency", desc: "Clear scopes, fair pricing, honest reporting — always." },
              { icon: Heart, title: "Reliability", desc: "We show up, we deliver, we communicate. Every time." },
              { icon: Sparkles, title: "Quality", desc: "Inspections, audits, and continuous training as standard." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Section className="text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Let's work together</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Tell us about your premises and we'll send a tailored quote within 24 hours.
        </p>
        <Link to="/quote" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:-translate-y-0.5 transition-all">
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </Section>
    </>
  );
}
