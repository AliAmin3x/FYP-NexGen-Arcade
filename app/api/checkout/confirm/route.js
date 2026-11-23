import { NextResponse } from "next/server";
import { HttpError, badRequest, readJson, requireSession, route } from "@/lib/api";
import { fulfillStripeSession, getStripe } from "@/lib/checkout";

// Called by the success page after Stripe redirects back. The webhook does the same thing server-to-server.
export const POST = route(async (request) => {
  const session = await requireSession(request);
  const { sessionId } = await readJson(request);
  if (!sessionId) throw badRequest("Missing checkout session");

  const stripe = getStripe();
  if (!stripe) throw new HttpError(503, "Card payments aren't configured on this server");

  const checkout = await stripe.checkout.sessions.retrieve(sessionId);
  if (checkout.metadata?.uid !== session.uid) throw new HttpError(403, "This checkout belongs to another account");
  if (checkout.payment_status !== "paid") return NextResponse.json({ paid: false });

  await fulfillStripeSession(checkout.id);
  return NextResponse.json({ paid: true });
});
