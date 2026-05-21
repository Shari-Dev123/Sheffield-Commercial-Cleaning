import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import logo from "@/assets/genx-logo.png";

export function Footer() {
  return (
    <footer className="mt-24 bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <img src={logo} alt="GenX Group" className="h-10 w-auto brightness-0 invert-0" />
            <p className="mt-4 max-w-md text-sm text-secondary-foreground/70">
              Premium commercial cleaning services across Sheffield and Yorkshire.
              Transparent. Reliable. Professional.
            </p>
            <div className="mt-6 space-y-2 text-sm text-secondary-foreground/80">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {SITE.location}</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> {SITE.phoneDisplay}</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> {SITE.email}</div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary">Company</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/about" className="text-secondary-foreground/70 hover:text-primary">About Us</Link></li>
              <li><Link to="/why-us" className="text-secondary-foreground/70 hover:text-primary">Why Choose Us</Link></li>
              <li><Link to="/testimonials" className="text-secondary-foreground/70 hover:text-primary">Testimonials</Link></li>
              <li><Link to="/contact" className="text-secondary-foreground/70 hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary">Services</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/services/$slug" params={{ slug: "commercial-cleaning" }} className="text-secondary-foreground/70 hover:text-primary">Commercial Cleaning</Link></li>
              <li><Link to="/services/$slug" params={{ slug: "window-cleaning" }} className="text-secondary-foreground/70 hover:text-primary">Window Cleaning</Link></li>
              <li><Link to="/services/$slug" params={{ slug: "pest-control" }} className="text-secondary-foreground/70 hover:text-primary">Pest Control</Link></li>
              <li><Link to="/services/$slug" params={{ slug: "washroom-hygiene" }} className="text-secondary-foreground/70 hover:text-primary">Washroom & Hygiene</Link></li>
              <li><Link to="/services/$slug" params={{ slug: "janitorial-supplies" }} className="text-secondary-foreground/70 hover:text-primary">Janitorial Supplies</Link></li>
              <li><Link to="/services/$slug" params={{ slug: "commercial-carpet-cleaning" }} className="text-secondary-foreground/70 hover:text-primary">Carpet Cleaning</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-secondary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} GenX Group. All rights reserved.</p>
          <p>Based in Sheffield · Serving Yorkshire</p>
        </div>
      </div>
    </footer>
  );
}
