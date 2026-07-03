import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell, StatCard, DataTable } from "@/components/page-shell";
import { devaBattiRecords, devaBattiSummary } from "@/lib/temple-data";

export const Route = createFileRoute("/deva-batti")({
  head: () => ({
    meta: [
      { title: "Deva Batti — Shree Mahadev Mandir" },
      { name: "description", content: "Stock and monthly usage of oil, wicks and puja items." },
      { property: "og:title", content: "Deva Batti (देवाबत्ती)" },
      { property: "og:description", content: "Temple puja supplies tracking." },
    ],
  }),
  component: DevaBatti,
});

type Row = (typeof devaBattiRecords)[number];

function DevaBatti() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="देवाबत्ती"
        title="Deva Batti"
        description="Oil, wicks, camphor and other items used for daily aarti and puja."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-2">
          <StatCard label="Current Stock" value={devaBattiSummary.currentStock} />
          <StatCard label="Monthly Usage" value={devaBattiSummary.monthlyUsage} />
        </div>

        <h2 className="mt-14 mb-6 font-display text-2xl font-bold text-deep-red">Purchase Records</h2>
        <DataTable<Row>
          columns={[
            { key: "item", label: "Item Name" },
            { key: "qty", label: "Quantity" },
            { key: "date", label: "Purchase Date" },
          ]}
          rows={devaBattiRecords}
        />
      </section>
    </PageShell>
  );
}
