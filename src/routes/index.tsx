import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck, Star, Sparkles, MapPin } from "lucide-react";
import { SERVICES, USPS, SECTORS, LOCATIONS } from "@/lib/content";
import { Section, Eyebrow } from "@/components/site/Section";
import * as Icons from "lucide-react";
import hero from "@/assets/hero-cleaning.jpg";
import team from "@/assets/about-team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reliable Commercial Cleaning Services in Yorkshire | GenX Group" },
      { name: "description", content: "GenX Group delivers reliable commercial cleaning across Sheffield and Yorkshire — offices, warehouses, Airbnbs, and more. Digital reports, evening slots, emergency cover." },
      { property: "og:title", content: "Reliable Commercial Cleaning Services in Yorkshire | GenX Group" },
      { property: "og:description", content: "Premium commercial cleaning across Sheffield and Yorkshire. Transparent, reliable, professional." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <SectorsSection />
      <LocationsSection />
      <WhyStrip />
      <AboutPreview />
      <TestimonialsPreview />
      <CTASection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-28">
        <div className="relative animate-fade-up">
          <Eyebrow>Sheffield · Yorkshire</Eyebrow>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Reliable commercial cleaning
            <span className="text-primary"> across Yorkshire</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-secondary-foreground/75">
            GenX Group is Sheffield's trusted cleaning partner — transparent pricing,
            digital reports after every clean, and flexible evening slots that work
            around your business.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-secondary-foreground backdrop-blur transition-colors hover:bg-white/10"
            >
              Explore Services
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-secondary-foreground/70">
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Fully insured</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> DBS-checked teams</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> 24/7 emergency cover</span>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="absolute -inset-4 rounded-3xl bg-primary/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <img src={hero} alt="GenX Group cleaner servicing a modern office" className="h-full w-full object-cover" width={1600} height={1200} />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-background p-4 shadow-soft sm:flex sm:items-center sm:gap-3">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary"><FileCheck2 className="h-5 w-5" /></div>
            <div>
              <p className="text-xs text-muted-foreground">After every clean</p>
              <p className="text-sm font-semibold text-foreground">Digital report delivered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: ShieldCheck, label: "Fully insured & DBS-checked" },
    { icon: FileCheck2, label: "Digital reports after every clean" },
    { icon: Sparkles, label: "Quality inspections on every site" },
    { icon: Star, label: "5★ rated by Yorkshire businesses" },
  ];
  return (
    <div className="border-y border-border bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3 text-sm text-foreground/80">
            <it.icon className="h-5 w-5 shrink-0 text-primary" />
            <span className="font-medium">{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServicesPreview() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <Eyebrow>Our services</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            Cleaning solutions tailored to every premises
          </h2>
          <p className="mt-3 text-muted-foreground">
            From corporate offices to warehouses and short-stay lets — one trusted team for it all.
          </p>
        </div>
        <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2 transition-all">
          View all services <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s) => {
          const Icon = (Icons as any)[s.icon] ?? Icons.Sparkles;
          return (
            <div
              key={s.slug}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function SectorsSection() {
  return (
    <div className="bg-secondary py-20 text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Eyebrow>Sectors we serve</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
              Specialist cleaning for every industry
            </h2>
            <p className="mt-3 text-secondary-foreground/70">
              From offices to warehouses, schools to hostels — tailored programmes for every premises type.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((s) => {
            const Icon = (Icons as any)[s.icon] ?? Icons.Sparkles;
            return (
              <div
                key={s.slug}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-secondary-foreground/70">{s.blurb}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function LocationsSection() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Locations</Eyebrow>
        <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
          Serving every major Yorkshire city
        </h2>
        <p className="mt-3 text-muted-foreground">
          Same trusted team, wherever your premises are based.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {LOCATIONS.map((l) => (
          <Link
            key={l.slug}
            to="/locations/$slug"
            params={{ slug: l.slug }}
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground/80 transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-soft"
          >
            <MapPin className="h-4 w-4 text-primary" /> {l.name}
          </Link>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link to="/locations" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2 transition-all">
          View all locations <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

function WhyStrip() {
  return (
    <div className="bg-muted/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Why GenX</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            A cleaner you can actually rely on
          </h2>
          <p className="mt-3 text-muted-foreground">
            Seven promises we make to every client, on every job.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {USPS.slice(0, 6).map((u) => {
            const Icon = (Icons as any)[u.icon] ?? Icons.Sparkles;
            return (
              <div key={u.title} className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{u.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{u.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link to="/why-us" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2 transition-all">
            See all reasons to choose us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function AboutPreview() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
            <img src={team} alt="The GenX Group cleaning team" className="h-full w-full object-cover" loading="lazy" width={1400} height={1000} />
          </div>
          <div className="absolute -bottom-6 -right-6 rounded-2xl bg-primary px-6 py-5 text-primary-foreground shadow-glow">
            <p className="text-3xl font-bold">500+</p>
            <p className="text-xs uppercase tracking-wider opacity-90">Cleans delivered</p>
          </div>
        </div>
        <div>
          <Eyebrow>About GenX Group</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            Sheffield-built. Yorkshire-trusted.
          </h2>
          <p className="mt-4 text-muted-foreground">
            We started GenX Group with one mission: bring transparency and consistency
            to commercial cleaning. Every site is supervised, every clean is reported,
            and every cleaner is trained to a standard we'd accept in our own homes.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Photo-backed digital reports after every visit",
              "Dedicated account manager for every contract",
              "Eco-conscious products as standard",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-foreground/80">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted">
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

function TestimonialsPreview() {
  const items = [
    {
      quote:
        "GenX transformed our office cleaning. The digital reports give us total peace of mind — we know exactly what was done and when.",
      name: "Sarah J.",
      role: "Operations Manager, Sheffield",
    },
    {
      quote:
        "Their evening team is brilliant. We never see them, but every morning the warehouse is spotless. Genuinely reliable.",
      name: "Mark D.",
      role: "Logistics Director, Rotherham",
    },
    {
      quote:
        "Best Airbnb cleaning service I've used in Yorkshire. Quick turnovers, hotel-standard finish, and no excuses.",
      name: "Priya K.",
      role: "Airbnb Host, Leeds",
    },
  ];
  return (
    <div className="bg-secondary py-20 text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Testimonials</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            Trusted by businesses across Yorkshire
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 text-secondary-foreground/85">"{t.quote}"</blockquote>
              <figcaption className="mt-5 text-sm">
                <p className="font-semibold">{t.name}</p>
                <p className="text-secondary-foreground/60">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

function CTASection() {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-[oklch(0.6_0.23_30)] px-8 py-16 text-primary-foreground sm:px-16">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-balance sm:text-4xl">
              Ready for a cleaner you can trust?
            </h2>
            <p className="mt-3 text-primary-foreground/85">
              Get a no-obligation quote within 24 hours. Or message us on WhatsApp for instant answers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground hover:opacity-90">
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/447300037877"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur hover:bg-white/20"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
