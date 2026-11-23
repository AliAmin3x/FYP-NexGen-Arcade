import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { fulfillStripeSession, getStripe } from "@/lib/checkout";

export const POST = route(async (request) => {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });

  let event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature"), secret);
  } catch (err) {
    return NextResponse.json({ error: `Invalid signature: ${err.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" && event.data.object.payment_status === "paid") {
    await fulfillStripeSession(event.data.object.id);
  }
  return NextResponse.json({ received: true });
});
