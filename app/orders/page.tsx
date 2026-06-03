"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
const TENANT = process.env.NEXT_PUBLIC_COHESIVITY_TENANT_ID;
const googleLoginUrl = `https://cohesivity.ai/edge/auth/${TENANT}/google`;

interface Order {
  id: number;
  status: string;
  total: number;
  created_at: string;
}

// Client-side auth token read
function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("stepx_access_token");
}

function OrdersContent() {
  const searchParams = useSearchParams();
  const justOrdered = searchParams.get("success") === "1";
  const orderId = searchParams.get("orderId");

  const [token, setToken] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const t = getToken();
    setToken(t);
    if (!t) {
      setLoading(false);
      return;
    }

    fetch("/api/auth/verify", {
      headers: { Authorization: `Bearer ${t}` },
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.valid) {
          localStorage.removeItem("stepx_access_token");
          setToken(null);
          setLoading(false);
          return;
        }
        return fetch(`/api/orders?userId=${data.user.id}`, {
          headers: { Authorization: `Bearer ${t}` },
        });
      })
      .then((r) => r?.json())
      .then((data) => {
        if (data?.orders) setOrders(data.orders);
      })
      .catch(() => setError("Failed to load orders."))
      .finally(() => setLoading(false));
  }, []);

  const loginUrl = `${googleLoginUrl}?return_to=/orders&redirect_uri=${
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.origin + "/auth/done")
      : ""
  }`;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-black mb-8">My Orders</h1>

      {/* Success message */}
      {justOrdered && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5 mb-8 flex items-start gap-3">
          <span className="text-2xl">✅</span>
          <div>
            <p className="font-bold text-green-400">Order Placed Successfully!</p>
            <p className="text-sm text-white/60 mt-1">
              Order #{orderId} confirmed. You&apos;ll receive a confirmation email shortly.
              Delivery in 2–4 business days.
            </p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="shimmer h-24 rounded-2xl" />
          ))}
        </div>
      ) : !token ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="text-xl font-bold mb-2">Sign in to View Your Orders</h2>
          <p className="text-white/50 text-sm mb-8">
            Log in with Google to see your order history and track deliveries.
          </p>
          <a
            href={loginUrl}
            className="btn-lime inline-block px-8 py-3.5 rounded-xl font-bold text-sm"
          >
            Sign in with Google →
          </a>
        </div>
      ) : error ? (
        <p className="text-red-400 text-sm">{error}</p>
      ) : orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">📦</div>
          <h2 className="text-xl font-bold mb-2">No Orders Yet</h2>
          <p className="text-white/50 text-sm mb-8">
            Your orders will appear here after you make your first purchase.
          </p>
          <Link
            href="/products"
            className="btn-lime inline-block px-8 py-3.5 rounded-xl font-bold text-sm"
          >
            Start Shopping →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-[#181818] border border-white/5 rounded-2xl p-5 flex items-center justify-between"
            >
              <div>
                <p className="font-bold">Order #{order.id}</p>
                <p className="text-sm text-white/40 mt-0.5">
                  {new Date(order.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <span
                  className={`badge mt-2 inline-block ${
                    order.status === "paid"
                      ? "badge-lime"
                      : order.status === "shipped"
                      ? "badge-white"
                      : "badge-red"
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <div className="text-right">
                <p className="text-lime font-black text-lg">
                  ₹{order.total.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-white/40">Loading...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
