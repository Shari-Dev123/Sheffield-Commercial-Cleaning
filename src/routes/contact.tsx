import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Section";
import { SITE } from "@/lib/site";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact GenX Group | Sheffield Cleaning Company" },
      { name: "description", content: "Get in touch with GenX Group. WhatsApp, phone, or email — we respond within 24 hours." },
      { property: "og:title", content: "Contact GenX Group" },
      { property: "og:description", content: "Sheffield-based commercial cleaning. Get in touch." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const cards = [
    { icon: MessageCircle, title: "WhatsApp", value: SITE.phoneDisplay, href: SITE.whatsapp, cta: "Chat now" },
    { icon: Phone, title: "Phone", value: SITE.phoneDisplay, href: `tel:+${SITE.phoneRaw}`, cta: "Call us" },
    { icon: Mail, title: "Email", value: SITE.email, href: `mailto:${SITE.email}`, cta: "Send email" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation."
        subtitle="The quickest way to reach us is WhatsApp — we typically reply within minutes during business hours."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.value}</p>
              <p className="mt-4 text-sm font-semibold text-primary group-hover:underline">{c.cta} →</p>
            </a>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-7">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Where we work</h3>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              GenX Group is based in {SITE.location.split(",")[0]} and serves the whole of Yorkshire — Sheffield, Rotherham, Doncaster, Barnsley, Leeds, and beyond.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-7">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">When we work</h3>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Office hours are Mon–Fri 8am–6pm. Cleaning shifts run early-morning, daytime, evening, and overnight — including emergency cover 24/7.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
