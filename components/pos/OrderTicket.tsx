"use client";

import { CartLine } from "@/lib/types";
import { computeBill } from "@/lib/gst";

export function OrderTicket({
  lines,
  onIncrement,
  onDecrement,
  onPlaceOrder,
  sending,
}: {
  lines: CartLine[];
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onPlaceOrder: () => void;
  sending: boolean;
}) {
  const { subtotal, cgstTotal, sgstTotal, grandTotal } = computeBill(lines);

  return (
    <div className="bg-paper border border-line rounded-ticket p-4 h-fit">
      <p className="font-display text-base text-ink mb-3">Current order</p>

      <div className="min-h-[60px]">
        {lines.length === 0 && (
          <p className="text-sm text-ink/40">Tap a dish to add it.</p>
        )}
        {lines.map((l) => (
          <div
            key={l.product.id}
            className="flex items-center justify-between text-sm py-1.5"
          >
            <span className="text-ink">{l.product.name}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onDecrement(l.product.id)}
                className="w-6 h-6 flex items-center justify-center border border-line rounded-ticket text-ink/60 hover:border-tamarind"
                aria-label={`Remove one ${l.product.name}`}
              >
                –
              </button>
              <span className="tabular w-4 text-center">{l.qty}</span>
              <button
                onClick={() => onIncrement(l.product.id)}
                className="w-6 h-6 flex items-center justify-center border border-line rounded-ticket text-ink/60 hover:border-marigold-dark"
                aria-label={`Add one ${l.product.name}`}
              >
                +
              </button>
              <span className="tabular w-16 text-right">
                ₹{(l.product.base_price * l.qty).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="ticket-tear my-3" />

      <div className="text-sm space-y-1">
        <Row label="Subtotal" value={subtotal} />
        <Row label="CGST" value={cgstTotal} />
        <Row label="SGST" value={sgstTotal} />
        <div className="flex justify-between text-lg font-medium pt-2 border-t border-line mt-2">
          <span>Total</span>
          <span className="tabular">₹{grandTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* One action: sends the KOT to the kitchen and generates the bill in
          the same step, since a cashier here needs both immediately, not a
          separate confirm click. */}
      <button
        onClick={onPlaceOrder}
        disabled={lines.length === 0 || sending}
        className="w-full mt-4 py-2 rounded-ticket bg-marigold text-white hover:bg-marigold-dark disabled:opacity-40 text-sm font-medium"
      >
        {sending ? "Sending order…" : "Send to kitchen & bill"}
      </button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-ink/60">
      <span>{label}</span>
      <span className="tabular">₹{value.toFixed(2)}</span>
    </div>
  );
}
