import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { TEMPLE } from "@/lib/temple-data";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="font-display text-2xl font-bold text-deep-red">{TEMPLE.name}</div>
          <p className="mt-1 text-sm tracking-widest text-muted-foreground uppercase">
            {TEMPLE.village}
          </p>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{TEMPLE.tagline}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/", l: "Home" },
              { to: "/about", l: "About Temple" },
              { to: "/committee", l: "Committee" },
              { to: "/donations", l: "Donations" },
              { to: "/expenses", l: "Expenses" },
              { to: "/contact", l: "Contact" },
            ].map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="text-muted-foreground transition hover:text-primary">
                  {i.l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">Reach Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{TEMPLE.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              <a href={`tel:${TEMPLE.phone}`} className="hover:text-primary">{TEMPLE.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${TEMPLE.email}`} className="hover:text-primary">{TEMPLE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="gold-divider" />
      <div className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {TEMPLE.name}. Managed with devotion by the Temple Committee.
      </div>
    </footer>
  );
}
