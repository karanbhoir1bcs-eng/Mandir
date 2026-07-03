import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { TEMPLE } from "@/lib/temple-data";
import heroImg from "@/assets/temple-hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${TEMPLE.name}` },
      { name: "description", content: `History and significance of ${TEMPLE.name}, ${TEMPLE.village}.` },
      { property: "og:title", content: `About — ${TEMPLE.name}` },
      { property: "og:description", content: "The history and daily life of our village temple." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Our Story"
        title="About the Temple"
        description={`A brief history of ${TEMPLE.name} and how it has served the villagers of ${TEMPLE.village} for generations.`}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-5 text-base leading-relaxed text-foreground/90">
          <p>
            {TEMPLE.name} was established in the year 1952 by the villagers of{" "}
            {TEMPLE.village}. Over seven decades, it has stood as the spiritual
            heart of our village — a place of daily aarti, community festivals
            and quiet reflection.
          </p>
          <p>
            The temple is maintained entirely through the sincere seva of the
            villagers. Vargani contributions from every family, donations from
            devotees, and the tireless work of the committee keep the temple
            running with pride and simplicity.
          </p>
          <p>
            Every morning and evening the temple bells call the village to prayer.
            On festival days, the courtyard fills with families, children and
            elders — young and old — sharing prasad and blessings.
          </p>
          <div className="card-elevated mt-8 p-6">
            <h3 className="font-display text-xl font-bold text-deep-red">Daily Rituals</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• Kakad Aarti — 5:30 AM</li>
              <li>• Morning Puja & Abhishek — 7:00 AM</li>
              <li>• Madhyanha Aarti — 12:00 PM</li>
              <li>• Sandhya Aarti — 7:30 PM</li>
              <li>• Shej Aarti — 9:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="lg:col-span-2">
          <img
            src={heroImg}
            alt="Temple exterior"
            loading="lazy"
            width={1920}
            height={1280}
            className="card-elevated aspect-[4/5] w-full object-cover"
          />
        </div>
      </section>
    </PageShell>
  );
}
