"use client";

// Auth-gated, live-data page — never statically prerender it at build
// time (would run without request context / real env values).
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Category, Product } from "@/lib/types";
import { AppShell } from "@/components/layout/AppShell";

export default function MenuAdminPage() {
  const supabase = createClient();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    categoryId: "",
    cgst: "2.5",
    sgst: "2.5",
  });

  async function loadAll() {
    const [{ data: cats }, { data: prods }] = await Promise.all([
      supabase.from("categories").select("*").order("sort_order"),
      supabase.from("products").select("*").order("name"),
    ]);
    if (cats) setCategories(cats);
    if (prods) setProducts(prods);
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function addCategory() {
    if (!newCategory.trim()) return;
    // outlet_id is filled server-side by RLS default in a fuller build;
    // for now the signed-in user's outlet comes from their profile row.
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { data: profile } = await supabase
      .from("profiles")
      .select("outlet_id")
      .eq("id", user?.id)
      .single();

    await supabase.from("categories").insert({
      name: newCategory,
      outlet_id: profile?.outlet_id,
      sort_order: categories.length,
    });
    setNewCategory("");
    loadAll();
  }

  async function addProduct() {
    if (!newProduct.name.trim() || !newProduct.categoryId || !newProduct.price)
      return;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { data: profile } = await supabase
      .from("profiles")
      .select("outlet_id")
      .eq("id", user?.id)
      .single();

    await supabase.from("products").insert({
      name: newProduct.name,
      base_price: Number(newProduct.price),
      category_id: newProduct.categoryId,
      cgst_rate: Number(newProduct.cgst),
      sgst_rate: Number(newProduct.sgst),
      outlet_id: profile?.outlet_id,
    });
    setNewProduct({ name: "", price: "", categoryId: "", cgst: "2.5", sgst: "2.5" });
    loadAll();
  }

  async function toggleActive(product: Product & { is_active?: boolean }) {
    await supabase
      .from("products")
      .update({ is_active: !product.is_active })
      .eq("id", product.id);
    loadAll();
  }

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState({ name: "", price: "", cgst: "", sgst: "" });
  const [rowError, setRowError] = useState<string | null>(null);

  function startEdit(p: Product) {
    setEditingId(p.id);
    setEditDraft({
      name: p.name,
      price: String(p.base_price),
      cgst: String(p.cgst_rate),
      sgst: String(p.sgst_rate),
    });
    setRowError(null);
  }

  async function saveEdit(id: string) {
    if (!editDraft.name.trim() || !editDraft.price) return;
    const { error } = await supabase
      .from("products")
      .update({
        name: editDraft.name,
        base_price: Number(editDraft.price),
        cgst_rate: Number(editDraft.cgst),
        sgst_rate: Number(editDraft.sgst),
      })
      .eq("id", id);
    if (error) {
      setRowError(error.message);
      return;
    }
    setEditingId(null);
    loadAll();
  }

  // Products already used in an order can't be hard-deleted (order_items
  // references them, and those rows are the historical record on real
  // bills). Try the delete; if the FK blocks it, fall back to disabling
  // instead so the action still does something useful rather than just
  // failing silently.
  async function deleteProduct(product: Product) {
    if (!confirm(`Delete "${product.name}"? This can't be undone.`)) return;
    const { error } = await supabase.from("products").delete().eq("id", product.id);
    if (error) {
      await supabase.from("products").update({ is_active: false }).eq("id", product.id);
      setRowError(
        `"${product.name}" has past orders, so it can't be deleted — disabled it instead.`
      );
    }
    loadAll();
  }

  async function deleteCategory(category: Category) {
    const inUse = products.some((p: any) => p.category_id === category.id);
    if (inUse) {
      setRowError(`"${category.name}" still has dishes in it — move or delete those first.`);
      return;
    }
    if (!confirm(`Delete category "${category.name}"?`)) return;
    const { error } = await supabase.from("categories").delete().eq("id", category.id);
    if (error) setRowError(error.message);
    loadAll();
  }

  return (
    <AppShell title="Menu admin">
      {rowError && (
        <div className="mb-4 bg-tamarind-light border border-tamarind text-tamarind rounded-ticket px-3 py-2 text-sm max-w-4xl flex justify-between items-start gap-3">
          <span>{rowError}</span>
          <button onClick={() => setRowError(null)} className="text-xs underline shrink-0">
            dismiss
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
        <section className="bg-paper border border-line rounded-ticket p-4">
          <p className="font-medium text-sm text-ink mb-3">Categories</p>
          <ul className="space-y-1 mb-4">
            {categories.map((c) => (
              <li key={c.id} className="flex items-center justify-between text-sm text-ink/70 py-0.5">
                <span>{c.name}</span>
                <button
                  onClick={() => deleteCategory(c)}
                  className="text-xs text-ink/30 hover:text-tamarind"
                  aria-label={`Delete ${c.name}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <input
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="e.g. Beverages"
              className="flex-1 border border-line rounded-ticket px-3 py-2 text-sm bg-white"
            />
            <button
              onClick={addCategory}
              className="px-4 py-2 rounded-ticket bg-marigold text-white text-sm font-medium hover:bg-marigold-dark"
            >
              Add
            </button>
          </div>
        </section>

        <section className="bg-paper border border-line rounded-ticket p-4">
          <p className="font-medium text-sm text-ink mb-3">Add a dish</p>
          <div className="space-y-2">
            <input
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              placeholder="Dish name"
              className="w-full border border-line rounded-ticket px-3 py-2 text-sm bg-white"
            />
            <select
              value={newProduct.categoryId}
              onChange={(e) =>
                setNewProduct({ ...newProduct, categoryId: e.target.value })
              }
              className="w-full border border-line rounded-ticket px-3 py-2 text-sm bg-white"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <input
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                placeholder="Price ₹"
                type="number"
                className="border border-line rounded-ticket px-3 py-2 text-sm bg-white"
              />
              <input
                value={newProduct.cgst}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, cgst: e.target.value })
                }
                placeholder="CGST %"
                type="number"
                className="border border-line rounded-ticket px-3 py-2 text-sm bg-white"
              />
              <input
                value={newProduct.sgst}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, sgst: e.target.value })
                }
                placeholder="SGST %"
                type="number"
                className="border border-line rounded-ticket px-3 py-2 text-sm bg-white"
              />
            </div>
            <button
              onClick={addProduct}
              className="w-full py-2 rounded-ticket bg-marigold text-white text-sm font-medium hover:bg-marigold-dark"
            >
              Add dish
            </button>
          </div>
        </section>

        <section className="bg-paper border border-line rounded-ticket p-4 lg:col-span-2">
          <p className="font-medium text-sm text-ink mb-3">All dishes</p>
          <div className="space-y-1">
            {products.map((p: any) =>
              editingId === p.id ? (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center gap-2 text-sm py-1.5 border-b border-line last:border-0"
                >
                  <input
                    value={editDraft.name}
                    onChange={(e) => setEditDraft({ ...editDraft, name: e.target.value })}
                    className="flex-1 min-w-[120px] border border-line rounded-ticket px-2 py-1 text-sm bg-white"
                  />
                  <input
                    value={editDraft.price}
                    onChange={(e) => setEditDraft({ ...editDraft, price: e.target.value })}
                    type="number"
                    placeholder="Price"
                    className="w-20 border border-line rounded-ticket px-2 py-1 text-sm bg-white"
                  />
                  <input
                    value={editDraft.cgst}
                    onChange={(e) => setEditDraft({ ...editDraft, cgst: e.target.value })}
                    type="number"
                    placeholder="CGST%"
                    className="w-16 border border-line rounded-ticket px-2 py-1 text-sm bg-white"
                  />
                  <input
                    value={editDraft.sgst}
                    onChange={(e) => setEditDraft({ ...editDraft, sgst: e.target.value })}
                    type="number"
                    placeholder="SGST%"
                    className="w-16 border border-line rounded-ticket px-2 py-1 text-sm bg-white"
                  />
                  <button
                    onClick={() => saveEdit(p.id)}
                    className="text-xs bg-marigold text-white rounded-ticket px-2 py-1 hover:bg-marigold-dark"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="text-xs border border-line rounded-ticket px-2 py-1"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-sm py-1.5 border-b border-line last:border-0"
                >
                  <span className={p.is_active === false ? "text-ink/30 line-through" : "text-ink"}>
                    {p.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="tabular text-ink/60">
                      ₹{p.base_price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => startEdit(p)}
                      className="text-xs border border-line rounded-ticket px-2 py-1 hover:border-marigold-dark"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => toggleActive(p)}
                      className="text-xs border border-line rounded-ticket px-2 py-1 hover:border-marigold-dark"
                    >
                      {p.is_active === false ? "Enable" : "Disable"}
                    </button>
                    <button
                      onClick={() => deleteProduct(p)}
                      className="text-xs text-ink/30 hover:text-tamarind"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
