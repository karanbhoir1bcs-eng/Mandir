import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell, StatCard, DataTable } from "@/components/page-shell";
import { donationRecords, donationSummary, formatINR } from "@/lib/temple-data";

export const Route = createFileRoute("/donations")({
  head: () => ({
    meta: [
      { title: "Donations — Shree Mahadev Mandir" },
      { name: "description", content: "List of donations received from devotees for temple activities." },
      { property: "og:title", content: "Donations (दान)" },
      { property: "og:description", content: "Transparent record of donations to the temple." },
    ],
  }),
  component: Donations,
});

type Row = (typeof donationRecords)[number];

function Donations() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="दान"
        title="Donations"
        description="Contributions received from devotees for the temple and community activities."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-2">
          <StatCard label="Total Donations" value={formatINR(donationSummary.totalDonations)} />
          <StatCard label="Total Donors" value={String(donationSummary.totalDonors)} />
        </div>

        <h2 className="mt-14 mb-6 font-display text-2xl font-bold text-deep-red">Donor Records</h2>
        <DataTable<Row>
          columns={[
            { key: "donor", label: "Donor Name" },
            { key: "city", label: "City" },
            { key: "amount", label: "Amount", render: (r) => formatINR(r.amount) },
            { key: "purpose", label: "Purpose" },
            { key: "date", label: "Date" },
          ]}
          rows={donationRecords}
        />
      </section>
    </PageShell>
  );
}
