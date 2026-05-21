import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/genx-logo.png";
import { SERVICES, LOCATIONS } from "@/lib/content";

const simpleLinks: { to: "/" | "/about"; label: string; exact?: boolean }[] = [
  { to: "/", label: "Home", exact: true },
  { to: "/about", label: "About Us" },
];

const tailLinks: { to: "/why-us" | "/contact"; label: string }[] = [
  { to: "/why-us", label: "Why Us" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex h-28 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="GenX Group" className="h-20 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {simpleLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.exact }}
            >
              {l.label}
            </Link>
          ))}

          <Dropdown
            label="Services"
            to="/services"
            items={SERVICES.map((s) => ({ to: `/services/${s.slug}`, label: s.title }))}
            allLabel="View all services"
          />

          <Dropdown
            label="Locations"
            to="/locations"
            items={LOCATIONS.map((l) => ({ to: `/locations/${l.slug}`, label: l.name }))}
            allLabel="All locations"
          />

          {tailLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/quote"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-glow hover:-translate-y-0.5"
          >
            Request a Quote
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-foreground lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {simpleLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
                activeProps={{ className: "text-primary bg-accent" }}
                activeOptions={{ exact: l.exact }}
              >
                {l.label}
              </Link>
            ))}

            <MobileGroup
              label="Services"
              parent="/services"
              isOpen={mobileSub === "services"}
              onToggle={() => setMobileSub(mobileSub === "services" ? null : "services")}
              items={SERVICES.map((s) => ({ to: `/services/${s.slug}`, label: s.title }))}
              onNavigate={() => setOpen(false)}
            />
            <MobileGroup
              label="Locations"
              parent="/locations"
              isOpen={mobileSub === "locations"}
              onToggle={() => setMobileSub(mobileSub === "locations" ? null : "locations")}
              items={LOCATIONS.map((l) => ({ to: `/locations/${l.slug}`, label: l.name }))}
              onNavigate={() => setOpen(false)}
            />

            {tailLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
                activeProps={{ className: "text-primary bg-accent" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/quote"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Dropdown({
  label,
  to,
  items,
  allLabel,
}: {
  label: string;
  to: string;
  items: { to: string; label: string }[];
  allLabel: string;
}) {
  return (
    <div className="group relative">
      <Link
        to={to}
        className="inline-flex items-center gap-1 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
        activeProps={{ className: "text-primary" }}
      >
        {label} <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
      </Link>
      <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
        <div className="overflow-hidden rounded-2xl border border-border bg-popover p-2 shadow-soft">
          {items.map((it) => (
            <Link
              key={it.to}
              to={it.to}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-primary"
            >
              {it.label}
            </Link>
          ))}
          <div className="mt-1 border-t border-border pt-1">
            <Link
              to={to}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-primary hover:bg-accent"
            >
              → {allLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileGroup({
  label,
  parent,
  isOpen,
  onToggle,
  items,
  onNavigate,
}: {
  label: string;
  parent: string;
  isOpen: boolean;
  onToggle: () => void;
  items: { to: string; label: string }[];
  onNavigate: () => void;
}) {
  return (
    <div className="rounded-md">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted"
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="ml-3 mt-1 flex flex-col gap-0.5 border-l border-border pl-2">
          <Link
            to={parent}
            onClick={onNavigate}
            className="rounded-md px-3 py-2 text-sm font-semibold text-primary hover:bg-muted"
          >
            All {label.toLowerCase()}
          </Link>
          {items.map((it) => (
            <Link
              key={it.to}
              to={it.to}
              onClick={onNavigate}
              className="rounded-md px-3 py-2 text-sm text-foreground/75 hover:bg-muted"
            >
              {it.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
