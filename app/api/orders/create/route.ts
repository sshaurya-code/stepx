import { NextRequest, NextResponse } from "next/server";
import { db, verifyToken } from "@/lib/cohesivity";
import Razorpay from "razorpay";

const rzp = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { amount, items, customer } = body;

  if (!amount || !items || !customer) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // Optional: verify auth token if provided
  let userId: number | null = null;
  const authHeader = req.headers.get("authorization");
  if (authHeader) {
    const token = authHeader.replace("Bearer ", "");
    const user = await verifyToken(token);
    if (user) userId = user.id;
  }

  const amountPaise = Math.round(amount * 100);

  // Create Razorpay order
  let rzpOrder: { id: string } | null = null;
  try {
    rzpOrder = await rzp.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `stepx_${Date.now()}`,
    }) as { id: string };
  } catch (err) {
    console.error("Razorpay error:", err);
    // If Razorpay keys not configured yet, create order without rzp
  }

  // Save to DB
  const { rows } = await db.query<{ id: number }[]>(
    `INSERT INTO orders
       (user_id, user_email, customer_name, customer_phone, shipping_address, total, razorpay_order_id, items_json, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
     RETURNING id`,
    [
      userId,
      customer.email,
      customer.name,
      customer.phone,
      JSON.stringify({
        address: customer.address,
        city: customer.city,
        state: customer.state,
        pincode: customer.pincode,
      }),
      amount,
      rzpOrder?.id || null,
      JSON.stringify(items),
    ]
  );

  const orderId = Array.isArray(rows) ? rows[0]?.id : null;

  return NextResponse.json({
    orderId,
    razorpayOrderId: rzpOrder?.id || null,
    amount: amountPaise,
    currency: "INR",
  });
}
