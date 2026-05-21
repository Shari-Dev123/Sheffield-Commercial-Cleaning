import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Section } from "@/components/site/Section";
import { SERVICES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Cleaning Quote | GenX Group" },
      { name: "description", content: "Get a no-obligation cleaning quote within 24 hours. Tell us about your premises and we'll tailor a programme." },
      { property: "og:title", content: "Request a Quote — GenX Group" },
      { property: "og:description", content: "Free, no-obligation cleaning quote within 24 hours." },
      { property: "og:url", content: "/quote" },
    ],
    links: [{ rel: "canonical", href: "/quote" }],
  }),
  component: QuotePage,
});

function QuotePage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Hi GenX Group, I'd like a quote.`,
      ``,
      `Name: ${data.get("name")}`,
      `Company: ${data.get("company") || "—"}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "—"}`,
      `Service: ${data.get("service")}`,
      `Frequency: ${data.get("frequency")}`,
      `Location: ${data.get("location")}`,
      ``,
      `Details: ${data.get("details") || "—"}`,
    ].join("\n");
    const url = `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank", "noopener");
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Tell us about your premises."
        subtitle="Share a few details and we'll come back to you within 24 hours with a tailored quote. Prefer to chat? Message us on WhatsApp."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10"
          >
            {sent ? (
              <div className="text-center py-12">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-2xl font-bold">Thanks — we're on it.</h3>
                <p className="mt-2 text-muted-foreground">
                  Your enquiry has been opened in WhatsApp. We'll respond within 24 hours.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Company" name="company" />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <SelectField label="Service required" name="service" required options={SERVICES.map(s => s.title)} />
                <SelectField label="Frequency" name="frequency" required options={["One-off", "Weekly", "Bi-weekly", "Monthly", "Daily", "Other"]} />
                <Field label="Location / Postcode" name="location" required className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">Tell us more</label>
                  <textarea
                    name="details"
                    rows={4}
                    placeholder="Size of premises, ideal start date, any specific needs…"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="sm:col-span-2 mt-2 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5"
                  >
                    Send via WhatsApp <Send className="h-4 w-4" />
                  </button>
                  <p className="self-center text-xs text-muted-foreground">
                    We'll reply within 24 hours.
                  </p>
                </div>
              </div>
            )}
          </form>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-border bg-secondary p-7 text-secondary-foreground">
              <h3 className="text-lg font-semibold">Prefer to chat?</h3>
              <p className="mt-2 text-sm text-secondary-foreground/70">
                Message us directly on WhatsApp for instant answers.
              </p>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
              <p className="mt-4 text-center text-sm text-secondary-foreground/70">{SITE.phoneDisplay}</p>
            </div>

            <div className="rounded-3xl border border-border bg-card p-7">
              <h3 className="text-lg font-semibold">What happens next?</h3>
              <ol className="mt-4 space-y-3 text-sm">
                {[
                  "We review your enquiry within 24 hours",
                  "Free on-site walkthrough (if required)",
                  "Tailored quote — no hidden fees",
                  "Cleans start, reports start landing in your inbox",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
                    <span className="text-foreground/80">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

function Field({ label, name, type = "text", required, className }: { label: string; name: string; type?: string; required?: boolean; className?: string; }) {
  return (
    <div className={className}>
      <label className="text-sm font-medium text-foreground">{label}{required && <span className="text-primary"> *</span>}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function SelectField({ label, name, options, required }: { label: string; name: string; options: readonly string[]; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium text-foreground">{label}{required && <span className="text-primary"> *</span>}</label>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
      >
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
