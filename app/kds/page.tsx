"use client";

// Auth-gated, live-data page — never statically prerender it at build
// time (would run without request context / real env values).
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { KitchenStatus, OrderItemRow } from "@/lib/types";
import { AppShell } from "@/components/layout/AppShell";

const COLUMNS: { status: KitchenStatus; label: string }[] = [
  { status: "pending", label: "New" },
  { status: "cooking", label: "Cooking" },
  { status: "ready", label: "Ready" },
];

export default function KdsPage() {
  const supabase = createClient();
  const [items, setItems] = useState<OrderItemRow[]>([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("order_items")
        .select("*, products(name)")
        .neq("kitchen_status", "served")
        .order("created_at");
      if (data) setItems(data as unknown as OrderItemRow[]);
    }
    load();

    // Merge each Realtime event into local state instead of refetching the
    // whole board every time — keeps KDS responsive once there are many
    // tickets in flight instead of re-querying on every single tap.
    const channel = supabase
      .channel("kds-order-items")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "order_items" },
        () => load() // new item needs its product name joined in — simplest to refetch
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "order_items" },
        (payload) => {
          const updated = payload.new as OrderItemRow;
          setItems((prev) =>
            updated.kitchen_status === "served"
              ? prev.filter((i) => i.id !== updated.id)
              : prev.map((i) => (i.id === updated.id ? { ...i, ...updated } : i))
          );
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "order_items" },
        (payload) => {
          setItems((prev) => prev.filter((i) => i.id !== (payload.old as any).id));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  async function advance(item: OrderItemRow) {
    const next: Record<KitchenStatus, KitchenStatus> = {
      pending: "cooking",
      cooking: "ready",
      ready: "served",
      served: "served",
    };
    await supabase
      .from("order_items")
      .update({ kitchen_status: next[item.kitchen_status] })
      .eq("id", item.id);
  }

  return (
    <AppShell title="Kitchen display">
      <div className="grid grid-cols-3 gap-4 max-w-4xl">
        {COLUMNS.map((col) => (
          <div key={col.status}>
            <p className="text-sm text-ink/50 mb-3 uppercase tracking-wide">
              {col.label}
            </p>
            <div className="space-y-3">
              {items
                .filter((i) => i.kitchen_status === col.status)
                .map((i) => (
                  <button
                    key={i.id}
                    onClick={() => advance(i)}
                    className="w-full text-left bg-paper border border-line rounded-ticket p-3 hover:border-marigold-dark"
                  >
                    <p className="text-ink text-sm font-medium">
                      {i.products?.name ?? "Item"} × {i.qty}
                    </p>
                    <p className="text-ink/40 text-xs mt-1">
                      {new Date(i.created_at).toLocaleTimeString()}
                    </p>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
