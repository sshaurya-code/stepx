"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-bar text-center py-2 px-4 text-xs font-semibold tracking-wide text-lime">
        🚀 FREE SHIPPING on orders above ₹999 &nbsp;|&nbsp; Use code{" "}
        <span className="font-black">STEPX10</span> for 10% off
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-lime flex items-center justify-center">
              <span className="text-[#0a0a0a] font-black text-sm">SX</span>
            </div>
            <span className="font-black text-xl tracking-tight">
              Step<span className="text-lime">X</span>
            </span>
          </Link>

          {/* Nav links – desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link
              href="/products"
              className="text-white/70 hover:text-lime transition-colors"
            >
              Shop All
            </Link>
            <Link
              href="/products?cat=height-insoles"
              className="text-white/70 hover:text-lime transition-colors"
            >
              Height Insoles
            </Link>
            <Link
              href="/products?cat=sports-insoles"
              className="text-white/70 hover:text-lime transition-colors"
            >
              Sports
            </Link>
            <Link
              href="/products?cat=socks"
              className="text-white/70 hover:text-lime transition-colors"
            >
              Socks
            </Link>
            <Link
              href="/products?cat=recovery"
              className="text-white/70 hover:text-lime transition-colors"
            >
              Recovery
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/orders"
              className="hidden md:block text-sm text-white/60 hover:text-white transition-colors"
            >
              Orders
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="relative p-2 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Open cart"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {count > 0 && (
                <span className="cart-badge absolute -top-1 -right-1">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <div className="md:hidden bg-[#111] border-t border-white/5 px-4 py-4 flex flex-col gap-4 text-sm font-medium">
            {[
              ["Shop All", "/products"],
              ["Height Insoles", "/products?cat=height-insoles"],
              ["Sports Insoles", "/products?cat=sports-insoles"],
              ["Socks", "/products?cat=socks"],
              ["Recovery", "/products?cat=recovery"],
              ["My Orders", "/orders"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-white/70 hover:text-lime transition-colors py-1"
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
