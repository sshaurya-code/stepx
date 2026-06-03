"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  const savings = product.originalPrice - product.price;

  return (
    <div className="product-card group bg-[#181818] rounded-2xl overflow-hidden border border-white/5 hover:border-lime/20 flex flex-col">
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="relative block aspect-square bg-[#222] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="product-img object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="badge badge-lime">{product.badge}</span>
          )}
          {product.isNew && !product.badge && (
            <span className="badge badge-white">New</span>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <span className="badge badge-red">-{product.discount}%</span>
        </div>
        {product.stock <= 50 && (
          <div className="absolute bottom-3 left-3">
            <span className="badge badge-red">Only {product.stock} left!</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-1">
          {product.categoryLabel}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-sm leading-snug group-hover:text-lime transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-white/50 mt-1 line-clamp-2">{product.tagline}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg
                key={s}
                className={`w-3 h-3 ${
                  s <= Math.round(product.rating) ? "star-filled" : "star-empty"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-white/40">
            {product.rating} ({product.reviewCount.toLocaleString("en-IN")})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">
          <span className="font-black text-xl text-lime">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <span className="price-original text-sm">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <p className="text-xs text-lime/70 mt-0.5">
          You save ₹{savings.toLocaleString("en-IN")}
        </p>

        {/* CTA */}
        <button
          onClick={() => add(product)}
          className="btn-lime mt-4 py-3 px-4 rounded-xl text-sm font-bold w-full"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
