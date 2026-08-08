"use client";

// Auth-gated, live-data page — never statically prerender it at build
// time (would run without request context / real env values).
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AppShell } from "@/components/layout/AppShell";

type TopItem = { name: string; qty: number };

export default function DashboardPage() {
  const supabase = createClient();
  const [todaySales, setTodaySales] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [topItems, setTopItems] = useState<TopItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);

      // Today's revenue + bill count come straight from the bills table —
      // this is the actual money collected, not an estimate off cart data.
      const { data: bills } = await supabase
        .from("bills")
        .select("grand_total")
        .gte("created_at", startOfDay.toISOString());

      setTodaySales(
        (bills ?? []).reduce((s, b) => s + Number(b.grand_total), 0)
      );
      setOrderCount((bills ?? []).length);

      // Top items today — aggregated client-side from order_items joined
      // through today's orders. Fine at this scale; move to a Postgres view
      // once order volume gets large.
      const { data: items } = await supabase
        .from("order_items")
        .select("qty, products(name), orders!inner(created_at)")
        .gte("orders.created_at", startOfDay.toISOString());

      const counts = new Map<string, number>();
      (items ?? []).forEach((i: any) => {
        const name = i.products?.name ?? "Unknown";
        counts.set(name, (counts.get(name) ?? 0) + i.qty);
      });
      const sorted = Array.from(counts.entries())
        .map(([name, qty]) => ({ name, qty }))
        .sort((a, b) => b.qty - a.qty)
        .slice(0, 5);
      setTopItems(sorted);

      setLoading(false);
    }
    load();
  }, [supabase]);

  return (
    <AppShell title="Reports">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mb-6">
        <StatCard label="Today's sales" value={`₹${todaySales.toFixed(2)}`} loading={loading} />
        <StatCard label="Bills today" value={String(orderCount)} loading={loading} />
        <StatCard
          label="Avg. bill value"
          value={`₹${orderCount ? (todaySales / orderCount).toFixed(2) : "0.00"}`}
          loading={loading}
        />
      </div>

      <div className="bg-paper border border-line rounded-ticket p-4 max-w-md">
        <p className="font-medium text-sm text-ink mb-3">Top items today</p>
        {loading && <p className="text-sm text-ink/40">Loading…</p>}
        {!loading && topItems.length === 0 && (
          <p className="text-sm text-ink/40">No sales recorded yet today.</p>
        )}
        <div className="space-y-2">
          {topItems.map((item) => (
            <div key={item.name} className="flex justify-between text-sm">
              <span className="text-ink">{item.name}</span>
              <span className="tabular text-ink/60">{item.qty} sold</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function StatCard({
  label,
  value,
  loading,
}: {
  label: string;
  value: string;
  loading: boolean;
}) {
  return (
    <div className="bg-paper border border-line rounded-ticket p-4">
      <p className="text-xs text-ink/50 mb-1">{label}</p>
      <p className="text-2xl font-medium tabular text-ink">
        {loading ? "…" : value}
      </p>
    </div>
  );
}
