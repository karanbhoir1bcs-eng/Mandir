import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHeader, PageShell } from "@/components/page-shell";
import { TEMPLE } from "@/lib/temple-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${TEMPLE.name}` },
      { name: "description", content: `Address, phone and map for ${TEMPLE.name}, ${TEMPLE.village}.` },
      { property: "og:title", content: `Contact — ${TEMPLE.name}` },
      { property: "og:description", content: "Get in touch with the temple committee." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: MapPin, label: "Address", value: TEMPLE.address },
    { icon: Phone, label: "Phone", value: TEMPLE.phone, href: `tel:${TEMPLE.phone}` },
    { icon: Mail, label: "Email", value: TEMPLE.email, href: `mailto:${TEMPLE.email}` },
    { icon: Clock, label: "Darshan Timings", value: "5:30 AM – 12:00 PM · 4:00 PM – 9:00 PM" },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow="Visit Us"
        title="Contact the Temple"
        description="For darshan, seva enquiries or to reach the committee — here are the details."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-2">
        <div className="space-y-4">
          {items.map((it) => (
            <div key={it.label} className="card-elevated flex gap-4 p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold-soft/60 text-deep-red">
                <it.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  {it.label}
                </div>
                {it.href ? (
                  <a href={it.href} className="mt-1 block break-words text-foreground hover:text-primary">
                    {it.value}
                  </a>
                ) : (
                  <div className="mt-1 break-words text-foreground">{it.value}</div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="card-elevated overflow-hidden">
          <iframe
            title="Temple location"
            src={TEMPLE.mapUrl}
            className="h-full min-h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </PageShell>
  );
}
