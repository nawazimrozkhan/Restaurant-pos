"use client";

import { useState } from "react";
import { Category, Product } from "@/lib/types";

export function MenuGrid({
  categories,
  products,
  activeCategory,
  onSelectCategory,
  onAddItem,
}: {
  categories: Category[];
  products: Product[];
  activeCategory: string | null;
  onSelectCategory: (id: string) => void;
  onAddItem: (product: Product) => void;
}) {
  const [search, setSearch] = useState("");

  // A typed search overrides the category filter — useful once a menu has
  // 150+ items and staff know the dish name faster than which tab it's under.
  const visible = search.trim()
    ? products.filter((p) =>
        p.name.toLowerCase().includes(search.trim().toLowerCase())
      )
    : products.filter((p) => p.category_id === activeCategory);

  return (
    <div className="grid grid-cols-[160px_1fr] gap-4">
      <div className="space-y-1 max-h-[calc(100vh-160px)] overflow-y-auto pr-1">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              setSearch("");
              onSelectCategory(c.id);
            }}
            className={`w-full text-left px-3 py-2 text-sm rounded-ticket border transition-colors ${
              c.id === activeCategory && !search
                ? "bg-marigold text-white border-marigold"
                : "bg-paper text-ink border-line hover:border-marigold-dark"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search a dish…"
          className="w-full border border-line rounded-ticket px-3 py-2 mb-3 text-sm bg-white"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {visible.map((p) => (
            <button
              key={p.id}
              onClick={() => onAddItem(p)}
              className="text-left bg-paper border border-line rounded-ticket p-3 hover:border-marigold-dark transition-colors"
            >
              <p className="text-sm font-medium text-ink">{p.name}</p>
              <p className="text-sm text-ink/60 tabular mt-1">
                ₹{p.base_price.toFixed(2)}
              </p>
            </button>
          ))}
          {visible.length === 0 && (
            <p className="text-sm text-ink/40 col-span-full py-8 text-center">
              {search ? "No dish matches that search." : "No items in this category yet."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
