import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { PageHeader, PageShell } from "@/components/page-shell";
import { committee } from "@/lib/temple-data";

export const Route = createFileRoute("/committee")({
  head: () => ({
    meta: [
      { title: "Temple Committee — Shree Mahadev Mandir" },
      { name: "description", content: "Members of the temple committee who manage seva, finances and events." },
      { property: "og:title", content: "Temple Committee" },
      { property: "og:description", content: "Meet the villagers who serve on the temple committee." },
    ],
  }),
  component: Committee,
});

function Committee() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Seva & Sevaks"
        title="Temple Committee"
        description="Villagers who volunteer their time to keep the temple running smoothly."
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {committee.map((m) => (
          <div key={m.name} className="card-elevated p-8 text-center">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-full temple-gradient font-display text-3xl font-bold text-cream shadow-[var(--shadow-glow)]">
              {m.initials}
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-deep-red">{m.name}</h3>
            <div className="mt-1 text-sm font-medium text-primary">{m.role}</div>
            <a
              href={`tel:${m.phone}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm text-foreground/80 transition hover:bg-gold-soft"
            >
              <Phone className="h-4 w-4 text-primary" /> {m.phone}
            </a>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
