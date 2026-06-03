"use client";

import { useState, useMemo } from "react";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [sort, setSort] = useState("popular");

  const filtered = useMemo(() => {
    let list =
      activeCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === "discount") list = [...list].sort((a, b) => b.discount - a.discount);

    return list;
  }, [activeCategory, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <p className="text-lime text-xs font-bold uppercase tracking-widest mb-2">
          Our Collection
        </p>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
          Shop All Products
        </h1>
        <p className="text-white/50 text-base">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""} — All with free shipping above ₹999
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 flex-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat.value
                  ? "bg-lime text-[#0a0a0a]"
                  : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-[#181818] border border-white/10 text-white text-sm rounded-xl px-3 py-2 shrink-0"
        >
          <option value="popular">Most Popular</option>
          <option value="rating">Top Rated</option>
          <option value="discount">Biggest Discount</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-white/40">
          <div className="text-5xl mb-4">🔍</div>
          <p>No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {/* Promo banner */}
      <div className="mt-14 rounded-2xl bg-[#0d1a00] border border-lime/10 p-6 text-center">
        <p className="text-sm text-white/60">
          Use code{" "}
          <span className="text-lime font-black text-base">STEPX10</span>
          {" "}for 10% off your first order · Free shipping on ₹999+
        </p>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center text-white/40">
          Loading products...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
