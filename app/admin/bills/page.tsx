"use client";

// Auth-gated, live-data page — never statically prerender it at build
// time (would run without request context / real env values).
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AppShell } from "@/components/layout/AppShell";
import { useProfile } from "@/lib/hooks/useProfile";

type Bill = {
  id: string;
  bill_no: string;
  grand_total: number;
  created_at: string;
  order_id: string;
};

export default function BillsAdminPage() {
  const supabase = createClient();
  const { profile } = useProfile();
  const [bills, setBills] = useState<Bill[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Editing/deleting is only meaningful for owner and admin — a manager can
  // still view this list (nav visibility allows it) but can't touch a bill.
  // The real enforcement is server-side in the bills RLS policies, so even
  // a manager hitting these functions directly gets rejected by Postgres,
  // not just hidden in this UI.
  const canModify = profile && ["owner", "admin"].includes(profile.role);

  async function loadBills() {
    const { data } = await supabase
      .from("bills")
      .select("id, bill_no, grand_total, created_at, order_id")
      .order("created_at", { ascending: false })
      .limit(100);
    if (data) setBills(data);
  }

  useEffect(() => {
    loadBills();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function saveEdit(billId: string) {
    setError(null);
    const amount = Number(editValue);
    if (Number.isNaN(amount) || amount < 0) {
      setError("Enter a valid amount.");
      return;
    }
    const { error: err } = await supabase
      .from("bills")
      .update({ grand_total: amount, subtotal: amount })
      .eq("id", billId);
    if (err) {
      setError(err.message);
      return;
    }
    setEditingId(null);
    loadBills();
  }

  async function deleteBill(billId: string) {
    if (!confirm("Delete this bill permanently? This can't be undone.")) return;
    const { error: err } = await supabase.from("bills").delete().eq("id", billId);
    if (err) {
      setError(err.message);
      return;
    }
    loadBills();
  }

  return (
    <AppShell title="Bills">
      {!canModify && (
        <p className="text-sm text-ink/50 mb-4 max-w-2xl">
          You can view bills here. Editing and deleting is restricted to owner/admin accounts.
        </p>
      )}
      {error && (
        <div className="mb-4 bg-tamarind-light border border-tamarind text-tamarind rounded-ticket px-3 py-2 text-sm max-w-2xl">
          {error}
        </div>
      )}

      <div className="bg-paper border border-line rounded-ticket max-w-2xl overflow-hidden">
        <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 px-4 py-2 text-xs text-ink/50 border-b border-line">
          <span>Bill no</span>
          <span>Date</span>
          <span>Total</span>
          <span></span>
        </div>
        {bills.map((b) => (
          <div
            key={b.id}
            className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 px-4 py-2 text-sm border-b border-line last:border-0 items-center"
          >
            <span className="text-ink">{b.bill_no}</span>
            <span className="text-ink/60">
              {new Date(b.created_at).toLocaleString()}
            </span>
            {editingId === b.id ? (
              <input
                autoFocus
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="border border-line rounded-ticket px-2 py-1 text-sm w-24 bg-white"
              />
            ) : (
              <span className="tabular text-ink">
                ₹{Number(b.grand_total).toFixed(2)}
              </span>
            )}
            {canModify ? (
              editingId === b.id ? (
                <div className="flex gap-1">
                  <button
                    onClick={() => saveEdit(b.id)}
                    className="text-xs border border-line rounded-ticket px-2 py-1 hover:border-marigold-dark"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="text-xs text-ink/50 px-2 py-1"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex gap-1">
                  <button
                    onClick={() => {
                      setEditingId(b.id);
                      setEditValue(String(b.grand_total));
                    }}
                    className="text-xs border border-line rounded-ticket px-2 py-1 hover:border-marigold-dark"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteBill(b.id)}
                    className="text-xs border border-tamarind text-tamarind rounded-ticket px-2 py-1 hover:bg-tamarind-light"
                  >
                    Delete
                  </button>
                </div>
              )
            ) : (
              <span />
            )}
          </div>
        ))}
        {bills.length === 0 && (
          <p className="text-sm text-ink/40 px-4 py-6">No bills yet.</p>
        )}
      </div>
    </AppShell>
  );
}
