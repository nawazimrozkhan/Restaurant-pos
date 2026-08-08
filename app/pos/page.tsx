"use client";

// Auth-gated, live-data page — never statically prerender it at build
// time (would run without request context / real env values).
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Category, Product, CartLine } from "@/lib/types";
import { MenuGrid } from "@/components/pos/MenuGrid";
import { OrderTicket } from "@/components/pos/OrderTicket";
import { AppShell } from "@/components/layout/AppShell";
import { computeBill } from "@/lib/gst";

export default function PosPage() {
  const supabase = createClient();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const { data: cats } = await supabase
        .from("categories")
        .select("*")
        .order("sort_order");
      const { data: prods } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true);

      if (cats) {
        setCategories(cats);
        setActiveCategory(cats[0]?.id ?? null);
      }
      if (prods) setProducts(prods);
    }
    load();
  }, [supabase]);

  function addItem(product: Product) {
    setCart((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  }

  function increment(productId: string) {
    setCart((prev) =>
      prev.map((l) =>
        l.product.id === productId ? { ...l, qty: l.qty + 1 } : l
      )
    );
  }

  function decrement(productId: string) {
    setCart((prev) =>
      prev
        .map((l) =>
          l.product.id === productId ? { ...l, qty: l.qty - 1 } : l
        )
        .filter((l) => l.qty > 0)
    );
  }

  // One action does three things: creates the order, writes order_items
  // (which the KDS picks up over Realtime as the KOT), and immediately
  // writes the bill row so the cashier lands straight on payment capture —
  // no separate "generate bill" click, and no risk of two orders existing
  // for the same ticket the way there was when KOT and bill were split.
  async function placeOrder() {
    setSending(true);
    setError(null);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not signed in — please log in again.");

      const { data: profile, error: profileErr } = await supabase
        .from("profiles")
        .select("outlet_id")
        .eq("id", user.id)
        .single();
      if (profileErr || !profile?.outlet_id) {
        throw new Error(
          "Your account isn't linked to an outlet yet — check the profiles table."
        );
      }

      const { data: order, error: orderErr } = await supabase
        .from("orders")
        .insert({
          outlet_id: profile.outlet_id,
          order_type: "dine_in",
          status: "kot_sent",
          created_by: user.id,
        })
        .select()
        .single();
      if (orderErr) throw orderErr;

      const itemRows = cart.map((l) => ({
        order_id: order.id,
        product_id: l.product.id,
        qty: l.qty,
        unit_price: l.product.base_price,
      }));
      const { error: itemsErr } = await supabase
        .from("order_items")
        .insert(itemRows);
      if (itemsErr) throw itemsErr;

      const { subtotal, cgstTotal, sgstTotal, grandTotal } = computeBill(cart);
      const billNo = `CP-${Date.now().toString().slice(-6)}`;
      const { error: billErr } = await supabase.from("bills").insert({
        order_id: order.id,
        bill_no: billNo,
        subtotal,
        cgst_total: cgstTotal,
        sgst_total: sgstTotal,
        grand_total: grandTotal,
      });
      if (billErr) throw billErr;

      setCart([]);
      router.push(`/orders/${order.id}/bill`);
    } catch (e: any) {
      setError(e.message ?? "Couldn't place the order. Try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <AppShell title="Point of sale">
      {error && (
        <div className="mb-4 bg-tamarind-light border border-tamarind text-tamarind rounded-ticket px-3 py-2 text-sm max-w-6xl">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 max-w-6xl">
        <MenuGrid
          categories={categories}
          products={products}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onAddItem={addItem}
        />
        <OrderTicket
          lines={cart}
          onIncrement={increment}
          onDecrement={decrement}
          onPlaceOrder={placeOrder}
          sending={sending}
        />
      </div>
    </AppShell>
  );
}
