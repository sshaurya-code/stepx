import { NextResponse } from "next/server";
import { db } from "@/lib/cohesivity";

export async function POST() {
  try {
    await db.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        user_email TEXT,
        customer_name TEXT,
        customer_phone TEXT,
        shipping_address TEXT,
        status TEXT DEFAULT 'pending',
        total INTEGER NOT NULL,
        razorpay_order_id TEXT,
        razorpay_payment_id TEXT,
        items_json TEXT,
        created_at TEXT DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      );
      CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
    `);

    return NextResponse.json({ success: true, message: "DB schema initialized" });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
