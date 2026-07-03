import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell, StatCard, DataTable } from "@/components/page-shell";
import { expenseRecords, expensesSummary, formatINR } from "@/lib/temple-data";

export const Route = createFileRoute("/expenses")({
  head: () => ({
    meta: [
      { title: "Temple Expenses — Shree Mahadev Mandir" },
      { name: "description", content: "Monthly and yearly expenses of the temple." },
      { property: "og:title", content: "Temple Expenses (मंदिराचा खर्च)" },
      { property: "og:description", content: "Full expense breakdown of the village temple." },
    ],
  }),
  component: Expenses,
});

type Row = (typeof expenseRecords)[number];

function Expenses() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="मंदिराचा खर्च"
        title="Temple Expenses"
        description="Full breakdown of the temple's monthly and yearly expenses."
      />
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-2">
          <StatCard label="Monthly Expense" value={formatINR(expensesSummary.monthlyExpense)} />
          <StatCard label="Total Annual Expense" value={formatINR(expensesSummary.annualExpense)} />
        </div>

        <h2 className="mt-14 mb-6 font-display text-2xl font-bold text-deep-red">Expense Records</h2>
        <DataTable<Row>
          columns={[
            { key: "name", label: "Expense Name" },
            {
              key: "category",
              label: "Category",
              render: (r) => (
                <span className="rounded-full bg-gold-soft/50 px-2.5 py-1 text-xs font-semibold text-deep-red">
                  {r.category}
                </span>
              ),
            },
            { key: "amount", label: "Amount", render: (r) => formatINR(r.amount) },
            { key: "date", label: "Date" },
            { key: "notes", label: "Notes" },
          ]}
          rows={expenseRecords}
        />
      </section>
    </PageShell>
  );
}
