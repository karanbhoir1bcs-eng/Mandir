import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  HandCoins,
  Heart,
  Flame,
  Zap,
  Wallet,
  CalendarDays,
  MapPin,
  Phone,
} from "lucide-react";
import heroImg from "@/assets/temple-hero.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import {
  TEMPLE,
  announcements,
  committee,
  devaBattiSummary,
  donationSummary,
  electricitySummary,
  expensesSummary,
  formatINR,
  varganiSummary,
} from "@/lib/temple-data";

export const Route = createFileRoute("/")({
  component: Home,
});

const infoCards = [
  {
    to: "/vargani",
    icon: HandCoins,
    title: "Vargani Collection",
    marathi: "वर्गणी",
    lines: [
      { l: "Total Families", v: String(varganiSummary.totalFamilies) },
      { l: "Total Collection", v: formatINR(varganiSummary.totalCollection) },
      { l: "Pending", v: formatINR(varganiSummary.pendingCollection) },
    ],
  },
  {
    to: "/donations",
    icon: Heart,
    title: "Donations",
    marathi: "दान",
    lines: [
      { l: "Total Donations", v: formatINR(donationSummary.totalDonations) },
      { l: "Total Donors", v: String(donationSummary.totalDonors) },
    ],
  },
  {
    to: "/deva-batti",
    icon: Flame,
    title: "Deva Batti",
    marathi: "देवाबत्ती",
    lines: [
      { l: "Current Stock", v: devaBattiSummary.currentStock },
      { l: "Monthly Usage", v: devaBattiSummary.monthlyUsage },
    ],
  },
  {
    to: "/electricity",
    icon: Zap,
    title: "Electricity Bill",
    marathi: "लाईट बिल",
    lines: [
      { l: "Current Month", v: formatINR(electricitySummary.currentMonthBill) },
      { l: "Status", v: electricitySummary.status },
    ],
  },
  {
    to: "/expenses",
    icon: Wallet,
    title: "Temple Expenses",
    marathi: "मंदिराचा खर्च",
    lines: [
      { l: "Monthly Expense", v: formatINR(expensesSummary.monthlyExpense) },
      { l: "Annual Expense", v: formatINR(expensesSummary.annualExpense) },
    ],
  },
] as const;

const gallery = [g1, g2, g3, g4, g5, g6];

function Home() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Shree Mahadev Mandir at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-red/70 via-deep-red/40 to-background" />
        <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
          <div className="mb-4 text-xs font-semibold tracking-[0.35em] text-gold-soft uppercase">
            🕉  {TEMPLE.village}
          </div>
          <h1 className="font-display text-5xl leading-tight font-bold text-cream drop-shadow-lg sm:text-6xl lg:text-7xl">
            {TEMPLE.name}
          </h1>
          <div className="mx-auto mt-6 h-px w-32 bg-gold" />
          <p className="mx-auto mt-6 max-w-2xl text-base text-cream/90 sm:text-lg">
            Welcome to the official website of {TEMPLE.name}. This website is
            created to keep all villagers informed about temple activities,
            donations, expenses, and important announcements.
          </p>
          <div className="mt-9">
            <a
              href="#information"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-deep-red shadow-[var(--shadow-glow)] transition hover:scale-105 hover:bg-gold-soft"
            >
              View Temple Information
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* INFORMATION CARDS */}
      <section id="information" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20">
        <SectionHead
          eyebrow="Temple Information"
          title="Everything the village should know"
          desc="Tap any card to see full details, records and dates."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {infoCards.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="card-elevated card-elevated-hover group flex flex-col p-7"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl temple-gradient text-cream shadow-[var(--shadow-soft)]">
                  <c.icon className="h-7 w-7" strokeWidth={2.25} />
                </div>
                <span className="text-2xl text-gold">॥</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-deep-red">
                {c.title}
                <span className="ml-2 text-base font-normal text-muted-foreground">
                  ({c.marathi})
                </span>
              </h3>
              <ul className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm">
                {c.lines.map((li) => (
                  <li key={li.l} className="flex items-center justify-between gap-3">
                    <span className="text-muted-foreground">{li.l}</span>
                    <span className="font-semibold text-foreground">{li.v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:gap-3">
                View details <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead
            eyebrow="Notice Board"
            title="Temple Announcements"
            desc="Festivals, meetings and important notices for the village."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {announcements.map((a) => (
              <article key={a.title} className="card-elevated card-elevated-hover p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full temple-gradient px-3 py-1 font-semibold text-cream uppercase">
                    {a.type}
                  </span>
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {new Date(a.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-deep-red">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITTEE PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHead
          eyebrow="Seva & Sevaks"
          title="Temple Committee"
          desc="The villagers who volunteer their time to manage the temple."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {committee.slice(0, 6).map((m) => (
            <div key={m.name} className="card-elevated p-6 text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full temple-gradient font-display text-2xl font-bold text-cream">
                {m.initials}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-deep-red">{m.name}</h3>
              <div className="text-sm text-primary">{m.role}</div>
              <a
                href={`tel:${m.phone}`}
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5" /> {m.phone}
              </a>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/committee"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View full committee <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead
            eyebrow="Gallery"
            title="Moments from our Mandir"
            desc="Festivals, aartis and everyday devotion."
          />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {gallery.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightbox(src)}
                className={`group relative overflow-hidden rounded-2xl ${
                  i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-[4/3]" : "aspect-square"
                }`}
              >
                <img
                  src={src}
                  alt={`Temple moment ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-deep-red/0 transition group-hover:bg-deep-red/20" />
              </button>
            ))}
          </div>
        </div>
        {lightbox && (
          <div
            className="fixed inset-0 z-50 grid place-items-center bg-deep-red/85 p-6 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <img src={lightbox} alt="" className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" />
          </div>
        )}
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20">
        <SectionHead
          eyebrow="Visit Us"
          title="Contact & Location"
          desc="Come for darshan, seva or to speak with the committee."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="card-elevated space-y-5 p-8">
            <div className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-soft/60 text-deep-red">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  Address
                </div>
                <div className="mt-1 text-foreground">{TEMPLE.address}</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-soft/60 text-deep-red">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  Phone
                </div>
                <a href={`tel:${TEMPLE.phone}`} className="mt-1 block text-foreground hover:text-primary">
                  {TEMPLE.phone}
                </a>
              </div>
            </div>
            <div className="rounded-2xl temple-gradient p-6 text-cream">
              <div className="font-display text-lg font-semibold">Darshan Timings</div>
              <div className="mt-2 text-sm text-cream/90">
                Morning: 5:30 AM – 12:00 PM · Evening: 4:00 PM – 9:00 PM
              </div>
              <div className="mt-1 text-sm text-cream/90">Aarti: 7:00 AM & 7:30 PM daily</div>
            </div>
          </div>
          <div className="card-elevated overflow-hidden">
            <iframe
              title="Temple location"
              src={TEMPLE.mapUrl}
              className="h-full min-h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">{eyebrow}</div>
      <h2 className="mt-3 font-display text-3xl font-bold text-deep-red sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-px w-20 bg-gold" />
      {desc && <p className="mt-4 text-muted-foreground">{desc}</p>}
    </div>
  );
}
