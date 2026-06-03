"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { items, remove, update, total, count, isOpen, setOpen } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="drawer-overlay fixed inset-0 z-50"
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <aside className="fixed right-0 top-0 h-full w-full max-w-[400px] z-50 bg-[#111] border-l border-white/8 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/8">
          <div>
            <h2 className="font-bold text-lg">Your Cart</h2>
            <p className="text-xs text-white/40">
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🛒</div>
              <p className="text-white/50 text-sm">Your cart is empty</p>
              <button
                onClick={() => setOpen(false)}
                className="mt-4 text-lime text-sm font-semibold hover:underline"
              >
                Start Shopping →
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-3 p-3 bg-white/3 rounded-xl border border-white/5"
              >
                <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#222]">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold leading-tight line-clamp-2">
                    {item.product.name}
                  </p>
                  <p className="text-lime text-sm font-bold mt-1">
                    ₹{item.product.price.toLocaleString("en-IN")}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => update(item.product.id, item.quantity - 1)}
                      className="w-6 h-6 rounded bg-white/8 hover:bg-white/15 flex items-center justify-center text-xs font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="text-sm font-bold w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => update(item.product.id, item.quantity + 1)}
                      className="w-6 h-6 rounded bg-white/8 hover:bg-white/15 flex items-center justify-center text-xs font-bold transition-colors"
                    >
                      +
                    </button>
                    <button
                      onClick={() => remove(item.product.id)}
                      className="ml-auto text-white/30 hover:text-red-400 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-white/8 space-y-3">
            {total < 999 && (
              <div className="text-xs text-center text-white/50 bg-lime/10 rounded-lg py-2 px-3">
                Add ₹{(999 - total).toLocaleString("en-IN")} more for FREE shipping! 🚀
              </div>
            )}
            {total >= 999 && (
              <div className="text-xs text-center text-lime bg-lime/10 rounded-lg py-2 px-3">
                ✅ You qualify for FREE shipping!
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/60">Subtotal</span>
              <span className="font-black text-lg">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setOpen(false)}
              className="btn-lime w-full py-4 rounded-xl text-center font-black text-base block"
            >
              Checkout →
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="w-full py-2 text-sm text-white/40 hover:text-white/70 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
