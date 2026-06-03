"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open(): void };
  }
}

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const discount = couponApplied ? Math.round(total * 0.1) : 0;
  const shipping = total - discount >= 999 ? 0 : 79;
  const finalTotal = total - discount + shipping;

  useEffect(() => {
    if (items.length === 0) router.push("/products");
  }, [items, router]);

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "STEPX10") {
      setCouponApplied(true);
    } else {
      alert("Invalid coupon code. Try STEPX10 for 10% off!");
    }
  };

  const handlePay = async () => {
    if (!form.name || !form.email || !form.phone || !form.address || !form.pincode) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const loaded = await loadRazorpay();
      if (!loaded) {
        alert("Failed to load payment gateway. Please check your connection.");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: finalTotal,
          items: items.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            qty: i.quantity,
            price: i.product.price,
          })),
          customer: form,
        }),
      });

      const data = await res.json();

      if (!data.orderId) {
        alert("Failed to create order. Please try again.");
        setLoading(false);
        return;
      }

      const rzpOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: "INR",
        name: "StepX",
        description: `Order #${data.orderId}`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#c8f135" },
        handler: async (response: Record<string, string>) => {
          const verify = await fetch("/api/orders/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: data.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });
          const vData = await verify.json();
          if (vData.success) {
            clear();
            router.push(`/orders?success=1&orderId=${data.orderId}`);
          } else {
            alert("Payment verification failed. Contact support.");
          }
        },
      };

      const rzp = new window.Razorpay(rzpOptions);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <Link href="/products" className="text-sm text-white/40 hover:text-lime transition-colors">
          ← Back to Shopping
        </Link>
        <h1 className="text-3xl font-black mt-4">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
        {/* Left: Form */}
        <div className="space-y-6">
          {/* Contact info */}
          <div className="bg-[#181818] border border-white/5 rounded-2xl p-6">
            <h2 className="font-bold text-base mb-5">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/50 font-medium block mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Arjun Sharma"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-white/50 font-medium block mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="arjun@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-white/50 font-medium block mb-1.5">
                  Phone *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Shipping address */}
          <div className="bg-[#181818] border border-white/5 rounded-2xl p-6">
            <h2 className="font-bold text-base mb-5">Shipping Address</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-white/50 font-medium block mb-1.5">
                  Address *
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="123, Main Street, Apartment 4B"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 font-medium block mb-1.5">City *</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Mumbai"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/50 font-medium block mb-1.5">State</label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="Maharashtra"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 font-medium block mb-1.5">
                  Pincode *
                </label>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="400001"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Coupon */}
          <div className="bg-[#181818] border border-white/5 rounded-2xl p-5">
            <h2 className="font-bold text-sm mb-4">Coupon Code</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                placeholder="STEPX10"
                disabled={couponApplied}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm disabled:opacity-50"
              />
              <button
                onClick={applyCoupon}
                disabled={couponApplied}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  couponApplied
                    ? "bg-green-500/20 text-green-400"
                    : "btn-lime"
                }`}
              >
                {couponApplied ? "✓ Applied" : "Apply"}
              </button>
            </div>
            {couponApplied && (
              <p className="text-xs text-lime mt-2">10% discount applied!</p>
            )}
          </div>
        </div>

        {/* Right: Order summary */}
        <div>
          <div className="bg-[#181818] border border-white/5 rounded-2xl p-5 sticky top-24">
            <h2 className="font-bold text-base mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#222] shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold line-clamp-2 leading-snug">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-white/40 mt-0.5">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold text-lime shrink-0">
                    ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-white/5 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-lime">
                  <span>Discount (10%)</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-white/60">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-lime" : ""}>
                  {shipping === 0 ? "FREE 🚀" : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between font-black text-base pt-2 border-t border-white/5">
                <span>Total</span>
                <span className="text-lime">₹{finalTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={handlePay}
              disabled={loading}
              className="btn-lime w-full py-4 rounded-xl font-black text-base mt-5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Processing..." : `Pay ₹${finalTotal.toLocaleString("en-IN")} →`}
            </button>
            <p className="text-[10px] text-white/30 text-center mt-3">
              🔒 Powered by Razorpay · 256-bit SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
