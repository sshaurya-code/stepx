"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProduct, PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProduct(slug);
  if (!product) notFound();

  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);

  const handleAddToCart = () => {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const savings = product.originalPrice - product.price;

  function StarRow({ rating }: { rating: number }) {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((s) => (
          <svg
            key={s}
            className={`w-4 h-4 ${s <= Math.round(rating) ? "star-filled" : "star-empty"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-white/40 mb-8">
        <Link href="/" className="hover:text-lime transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-lime transition-colors">Products</Link>
        <span>/</span>
        <span className="text-white/70">{product.name}</span>
      </div>

      {/* Main product grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Images */}
        <div>
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#181818] mb-3">
            <Image
              src={product.images[activeImg]}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 badge badge-lime">{product.badge}</span>
            )}
            <span className="absolute top-4 right-4 badge badge-red">
              -{product.discount}%
            </span>
          </div>
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden bg-[#181818] border-2 transition-all ${
                    activeImg === i ? "border-lime" : "border-transparent"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-lime mb-2">
            {product.categoryLabel}
          </p>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
            {product.name}
          </h1>
          <p className="text-lg text-white/60 font-medium mb-4">{product.tagline}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-5">
            <StarRow rating={product.rating} />
            <span className="text-sm text-white/60 font-medium">
              {product.rating} ({product.reviewCount.toLocaleString("en-IN")} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3 mb-2">
            <span className="text-4xl font-black text-lime">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span className="price-original text-xl mb-1">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          </div>
          <p className="text-sm text-lime/70 mb-6">
            You save ₹{savings.toLocaleString("en-IN")} ({product.discount}% OFF)
          </p>

          {/* Stock warning */}
          {product.stock <= 50 && (
            <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 rounded-xl px-4 py-2.5 mb-5 w-fit">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              Only {product.stock} left in stock!
            </div>
          )}

          {/* Quantity + CTA */}
          <div className="flex gap-3 mb-6">
            <div className="flex items-center gap-1 bg-white/5 rounded-xl border border-white/10">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-3 py-3 hover:text-lime transition-colors font-bold"
              >
                −
              </button>
              <span className="w-10 text-center font-bold text-base">{qty}</span>
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                className="px-3 py-3 hover:text-lime transition-colors font-bold"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3.5 rounded-xl font-black text-sm transition-all ${
                added
                  ? "bg-green-500 text-white"
                  : "btn-lime"
              }`}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart →"}
            </button>
          </div>

          <Link
            href="/checkout"
            onClick={() => add(product, qty)}
            className="w-full block text-center py-3.5 rounded-xl border border-white/15 hover:border-lime/40 font-bold text-sm transition-all hover:text-lime mb-8"
          >
            Buy Now
          </Link>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { icon: "🚀", label: "Ships in 24h" },
              { icon: "🔒", label: "Secure Pay" },
              { icon: "↩️", label: "30-Day Return" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="text-center bg-white/3 rounded-xl py-3 border border-white/5"
              >
                <div className="text-xl mb-1">{icon}</div>
                <div className="text-[10px] text-white/50 font-medium">{label}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Features */}
          <div className="bg-[#181818] border border-white/5 rounded-2xl p-5">
            <h3 className="font-bold text-sm mb-4 text-white/80">What&apos;s Included</h3>
            <ul className="space-y-2.5">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                  <span className="w-5 h-5 rounded-full bg-lime/15 text-lime flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <div className="mb-8">
            <p className="text-lime text-xs font-bold uppercase tracking-widest mb-2">
              You Might Also Like
            </p>
            <h2 className="text-2xl font-black">Related Products</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
