import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell, StatCard, DataTable } from "@/components/page-shell";
import { varganiRecords, varganiSummary, formatINR } from "@/lib/temple-data";

export const Route = createFileRoute("/vargani")({
  head: () => ({
    meta: [
      { title: "Vargani Collection — Shree Mahadev Mandir" },
      { name: "description", content: "Family-wise Vargani (annual contribution) collection details." },
      { property: "og:title", content: "Vargani Collection (वर्गणी)" },
      { property: "og:description", content: "Transparent record of village Vargani contributions." },
    ],
  }),
  component: Vargani,
});

type Row = (typeof varganiRecords)[number];

function Vargani() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="वर्गणी"
        title="Vargani Collection"
        description="Family-wise contributions from the villagers for the upkeep of the temple."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-3">
          <StatCard label="Total Families" value={String(varganiSummary.totalFamilies)} />
          <StatCard label="Total Collection" value={formatINR(varganiSummary.totalCollection)} />
          <StatCard label="Pending Collection" value={formatINR(varganiSummary.pendingCollection)} hint="Yet to receive" />
        </div>

        <h2 className="mt-14 mb-6 font-display text-2xl font-bold text-deep-red">Family Records</h2>
        <DataTable<Row>
          columns={[
            { key: "family", label: "Family Name" },
            { key: "mobile", label: "Mobile" },
            {
              key: "amount",
              label: "Amount Paid",
              render: (r) => (r.amount ? formatINR(r.amount) : "—"),
            },
            { key: "date", label: "Payment Date" },
            {
              key: "status",
              label: "Status",
              render: (r) => (
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    r.status === "Paid"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-deep-red/10 text-deep-red"
                  }`}
                >
                  {r.status}
                </span>
              ),
            },
          ]}
          rows={varganiRecords}
        />
      </section>
    </PageShell>
  );
}
