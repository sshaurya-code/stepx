import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/cohesivity";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
    await req.json();

  // Verify Razorpay signature
  const secret = process.env.RAZORPAY_KEY_SECRET!;
  const body = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  if (expectedSig !== razorpaySignature) {
    return NextResponse.json(
      { success: false, error: "Invalid signature" },
      { status: 400 }
    );
  }

  await db.run(
    `UPDATE orders SET status = 'paid', razorpay_payment_id = ? WHERE id = ?`,
    [razorpayPaymentId, orderId]
  );

  return NextResponse.json({ success: true });
}
