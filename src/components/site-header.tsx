import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/temple-logo.png";
import { TEMPLE } from "@/lib/temple-data";
import { useAuth } from "@/contexts/auth-context";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Temple" },
  { to: "/committee", label: "Temple Committee" },
  { to: "/donations", label: "Donations" },
  { to: "/expenses", label: "Expenses" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-gradient-to-r from-yellow-200/95 via-yellow-100/95 to-amber-200/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:py-4">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="Temple logo"
            width={48}
            height={48}
            className="h-11 w-11 shrink-0 rounded-full bg-gold-soft/40 p-1 ring-1 ring-gold/40"
          />
          <div className="min-w-0">
            <div className="truncate font-display text-lg leading-tight font-bold text-deep-red sm:text-xl">
              {TEMPLE.name}
            </div>
            <div className="truncate text-[11px] tracking-widest text-muted-foreground uppercase">
              {TEMPLE.village}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {isAuthenticated && nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{
                className:
                  "text-primary bg-secondary",
              }}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
          {isAuthenticated && (
            <button
              onClick={() => logout()}
              className="ml-2 rounded-full border border-gold px-4 py-1.5 text-sm font-semibold text-deep-red transition-colors hover:bg-gold-soft"
            >
              Logout
            </button>
          )}
        </nav>

        <button
          type="button"
          className="rounded-full border border-border p-2 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {isAuthenticated && nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-secondary text-primary" }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            {isAuthenticated && (
              <>
                <div className="my-2 h-px bg-border/60" />
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-deep-red hover:bg-secondary"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
