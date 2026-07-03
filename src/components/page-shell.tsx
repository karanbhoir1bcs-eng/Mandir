import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <section className="border-b border-border/60 bg-gradient-to-b from-gold-soft/30 to-background">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:py-20">
        {eyebrow && (
          <div className="mb-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-4xl font-bold text-deep-red sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="card-elevated p-6">
      <div className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        {label}
      </div>
      <div className="mt-3 font-display text-3xl font-bold text-deep-red sm:text-4xl">{value}</div>
      {hint && <div className="mt-1 text-sm text-muted-foreground">{hint}</div>}
    </div>
  );
}

export function DataTable<T>({
  columns,
  rows,
}: {
  columns: { key: keyof T & string; label: string; render?: (row: T) => ReactNode }[];
  rows: readonly T[];
}) {
  return (
    <div className="card-elevated overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-secondary/60 text-left">
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  className="px-5 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row, i) => (
              <tr key={i} className="transition hover:bg-secondary/30">
                {columns.map((c) => (
                  <td key={c.key} className="px-5 py-3 text-foreground/90">
                    {c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
