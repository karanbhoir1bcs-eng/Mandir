import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell, StatCard, DataTable } from "@/components/page-shell";
import { electricityRecords, electricitySummary, formatINR } from "@/lib/temple-data";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/electricity")({
  head: () => ({
    meta: [
      { title: "Electricity Bill — Shree Mahadev Mandir" },
      { name: "description", content: "Monthly electricity bills of the temple." },
      { property: "og:title", content: "Electricity Bill (लाईट बिल)" },
      { property: "og:description", content: "Monthly MSEB bill and payment status." },
    ],
  }),
  component: Electricity,
});

type Row = (typeof electricityRecords)[number];

function Electricity() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="लाईट बिल"
        title="Electricity Bill"
        description="Monthly light bill of the temple with payment status."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-2">
          <StatCard label="Current Month Bill" value={formatINR(electricitySummary.currentMonthBill)} />
          <StatCard label="Payment Status" value={electricitySummary.status} />
        </div>

        <h2 className="mt-14 mb-6 font-display text-2xl font-bold text-deep-red">Monthly Records</h2>
        <DataTable<Row>
          columns={[
            { key: "month", label: "Month" },
            { key: "amount", label: "Bill Amount", render: (r) => formatINR(r.amount) },
            { key: "date", label: "Payment Date" },
            {
              key: "status",
              label: "Status",
              render: (r) => (
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    r.status === "Paid" ? "bg-emerald-100 text-emerald-800" : "bg-deep-red/10 text-deep-red"
                  }`}
                >
                  {r.status}
                </span>
              ),
            },
            {
              key: "billUrl",
              label: "Bill Image",
              render: (r) =>
                r.billUrl ? (
                  <a
                    href={r.billUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    View Bill <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="text-xs text-muted-foreground">—</span>
                ),
            },
          ]}
          rows={electricityRecords}
        />
      </section>
    </PageShell>
  );
}
