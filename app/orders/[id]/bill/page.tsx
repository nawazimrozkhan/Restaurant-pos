"use client";

// Auth-gated, live-data page — never statically prerender it at build
// time (would run without request context / real env values).
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CartLine } from "@/lib/types";
import { AppShell } from "@/components/layout/AppShell";
import { useProfile } from "@/lib/hooks/useProfile";

type PaymentMethod = "cash" | "card" | "upi" | "wallet";

type Bill = {
  id: string;
  bill_no: string;
  subtotal: number;
  cgst_total: number;
  sgst_total: number;
  grand_total: number;
};

export default function BillPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = createClient();
  const { profile } = useProfile();

  const [lines, setLines] = useState<CartLine[]>([]);
  const [bill, setBill] = useState<Bill | null>(null);
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [reference, setReference] = useState("");
  const [saving, setSaving] = useState(false);
  const [paid, setPaid] = useState(false);
  const [existingPayment, setExistingPayment] = useState<PaymentMethod | null>(null);
  const [voiding, setVoiding] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const { data: items } = await supabase
        .from("order_items")
        .select("qty, unit_price, product_id, products(id, name, cgst_rate, sgst_rate)")
        .eq("order_id", id);

      if (items) {
        setLines(
          items.map((i: any) => ({
            product: {
              id: i.product_id,
              name: i.products.name,
              base_price: i.unit_price,
              cgst_rate: i.products.cgst_rate,
              sgst_rate: i.products.sgst_rate,
              category_id: "",
            },
            qty: i.qty,
          }))
        );
      }

      // The bill is created by the POS the moment the order is placed —
      // this screen reads it rather than generating a new one, so a bill
      // number never gets minted twice for the same order. maybeSingle()
      // returns null instead of throwing when the bill isn't there yet
      // (e.g. a stale/bad link), so we can show a real "not found" state.
      const { data: existingBill, error: billErr } = await supabase
        .from("bills")
        .select("id, bill_no, subtotal, cgst_total, sgst_total, grand_total")
        .eq("order_id", id)
        .maybeSingle();

      if (billErr) {
        setLoadError("Couldn't load this bill. Try refreshing.");
        return;
      }
      if (!existingBill) {
        setNotFound(true);
        return;
      }
      setBill(existingBill);

      const { data: payment } = await supabase
        .from("payments")
        .select("method")
        .eq("order_id", id)
        .maybeSingle();
      if (payment) {
        setExistingPayment(payment.method);
        setPaid(true);
      }
    }
    if (id) load();
  }, [id, supabase]);

  async function confirmPayment() {
    if (!bill) return;
    setSaving(true);
    try {
      const { error: payErr } = await supabase.from("payments").insert({
        order_id: id,
        method,
        amount: bill.grand_total,
        reference_no: reference || null,
      });
      if (payErr) throw payErr;

      await supabase
        .from("orders")
        .update({ status: "billed", closed_at: new Date().toISOString() })
        .eq("id", id);

      setPaid(true);
    } finally {
      setSaving(false);
    }
  }

  // Owner/admin only — removes the payment and bill, and reopens the order
  // so a genuine billing mistake can be corrected, instead of leaving a
  // wrong bill permanently on the books. Kitchen ticket (order_items) is
  // untouched since the food was still cooked.
  const canVoid = profile && ["owner", "admin"].includes(profile.role);

  async function voidBill() {
    if (!canVoid) return;
    if (!confirm("Void this bill? This removes the payment and bill record.")) return;
    setVoiding(true);
    try {
      await supabase.from("payments").delete().eq("order_id", id);
      await supabase.from("bills").delete().eq("order_id", id);
      await supabase.from("orders").update({ status: "void" }).eq("id", id);
      router.push("/pos");
    } finally {
      setVoiding(false);
    }
  }

  if (notFound) {
    return (
      <AppShell title="Bill">
        <div className="bg-paper border border-line rounded-ticket p-6 w-full max-w-sm text-center">
          <p className="text-sm text-ink/60 mb-4">
            No bill found for this order. It may have been voided already.
          </p>
          <button
            onClick={() => router.push("/pos")}
            className="w-full py-2 rounded-ticket bg-marigold text-white hover:bg-marigold-dark text-sm font-medium"
          >
            Back to POS
          </button>
        </div>
      </AppShell>
    );
  }

  if (loadError) {
    return (
      <AppShell title="Bill">
        <p className="text-sm text-tamarind">{loadError}</p>
      </AppShell>
    );
  }

  if (!bill) {
    return (
      <AppShell title="Bill">
        <p className="text-sm text-ink/50">Loading bill…</p>
      </AppShell>
    );
  }

  if (paid) {
    return (
      <AppShell title="Bill">
        <div className="bg-paper border border-line rounded-ticket p-6 w-full max-w-sm text-center">
          <p className="font-display text-lg text-ink mb-1">Bill {bill.bill_no}</p>
          <p className="text-sm text-ink/50 mb-4">
            Paid via {existingPayment ?? method}
          </p>
          <p className="text-2xl font-medium tabular mb-6">
            ₹{bill.grand_total.toFixed(2)}
          </p>
          <button
            onClick={() => router.push("/pos")}
            className="w-full py-2 rounded-ticket bg-marigold text-white hover:bg-marigold-dark text-sm font-medium mb-2"
          >
            New order
          </button>
          {canVoid && (
            <button
              onClick={voidBill}
              disabled={voiding}
              className="w-full py-2 rounded-ticket border border-tamarind text-tamarind hover:bg-tamarind-light text-sm font-medium disabled:opacity-40"
            >
              {voiding ? "Voiding…" : "Void bill"}
            </button>
          )}
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Bill">
      <div className="bg-paper border border-line rounded-ticket p-6 w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg text-ink">Bill {bill.bill_no}</h2>
          {canVoid && (
            <button
              onClick={voidBill}
              disabled={voiding}
              className="text-xs text-tamarind border border-tamarind rounded-ticket px-2 py-1 hover:bg-tamarind-light disabled:opacity-40"
            >
              Void
            </button>
          )}
        </div>

        <div className="text-sm space-y-1 mb-4">
          {lines.map((l) => (
            <div key={l.product.id} className="flex justify-between">
              <span>
                {l.product.name} × {l.qty}
              </span>
              <span className="tabular">
                ₹{(l.product.base_price * l.qty).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="ticket-tear my-3" />

        <div className="text-sm space-y-1 mb-4">
          <div className="flex justify-between text-ink/60">
            <span>Subtotal</span>
            <span className="tabular">₹{bill.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-ink/60">
            <span>CGST</span>
            <span className="tabular">₹{bill.cgst_total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-ink/60">
            <span>SGST</span>
            <span className="tabular">₹{bill.sgst_total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-medium border-t border-line pt-2 mt-2">
            <span>Total</span>
            <span className="tabular">₹{bill.grand_total.toFixed(2)}</span>
          </div>
        </div>

        <label className="block text-sm text-ink/70 mb-1">Payment method</label>
        <div className="grid grid-cols-4 gap-2 mb-4">
          {(["cash", "card", "upi", "wallet"] as PaymentMethod[]).map((m) => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              className={`py-2 text-xs rounded-ticket border capitalize ${
                method === m
                  ? "bg-marigold text-white border-marigold"
                  : "border-line text-ink/70"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {method !== "cash" && (
          <input
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Reference / transaction ID"
            className="w-full border border-line rounded-ticket px-3 py-2 mb-4 text-sm bg-white"
          />
        )}

        <button
          onClick={confirmPayment}
          disabled={saving}
          className="w-full py-2 rounded-ticket bg-marigold text-white hover:bg-marigold-dark disabled:opacity-40 text-sm font-medium"
        >
          {saving ? "Recording payment…" : `Confirm ₹${bill.grand_total.toFixed(2)} paid`}
        </button>
      </div>
    </AppShell>
  );
}
