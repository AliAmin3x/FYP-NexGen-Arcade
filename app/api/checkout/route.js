import { NextResponse } from "next/server";
import Cart from "@/models/Cart";
import Order from "@/models/Order";
import { HttpError, badRequest, readJson, requireSession, route } from "@/lib/api";
import { ORDER_STATUS, PAYMENT_METHODS } from "@/lib/constants";
import { getDiscount } from "@/lib/promo";
import { getStripe, priceItems } from "@/lib/checkout";
import { getOwnedGameIds, listCart } from "@/lib/store";

const WALLET_METHODS = ["easypaisa", "jazzcash"];

/**
 * Turns the signed-in user's cart into orders. Prices are always read from the database.
 *  - Free carts (or a 100% promo) are fulfilled immediately.
 *  - Card payments create a Stripe Checkout session and return its URL.
 *  - Wallet payments are recorded as pending until an admin confirms the transaction id.
 */
export const POST = route(async (request) => {
  const session = await requireSession(request);
  const { method, promoCode, transactionId } = await readJson(request);
  if (!PAYMENT_METHODS[method]) throw badRequest("Choose a payment method");

  const owned = await getOwnedGameIds(session.uid);
  const games = (await listCart(session.uid)).map((e) => e.game).filter((g) => !owned.has(g.id));
  if (!games.length) throw badRequest("Your cart is empty");

  const discount = getDiscount(promoCode);
  if (promoCode && !discount) throw badRequest("That promo code isn't valid");
  const items = priceItems(games, discount);
  const total = items.reduce((sum, i) => sum + i.price, 0);

  const createOrders = (fields) =>
    Order.insertMany(
      items.map(({ game, price }) => ({
        uid: session.uid,
        game: game.id,
        title: game.title,
        price,
        developerUid: game.uid,
        promoCode: discount ? promoCode.toUpperCase() : undefined,
        ...fields,
      }))
    );
  const clearCart = () => Cart.deleteMany({ uid: session.uid, game: { $in: games.map((g) => g.id) } });

  if (total === 0) {
    await createOrders({ method: "free", status: ORDER_STATUS.PAID });
    await clearCart();
    return NextResponse.json({ redirect: "/library?purchased=1" });
  }

  if (WALLET_METHODS.includes(method)) {
    const reference = String(transactionId || "").trim();
    if (reference.length < 6) throw badRequest("Enter the transaction ID from your wallet receipt");
    await createOrders({ method, status: ORDER_STATUS.PENDING_REVIEW, reference });
    await clearCart();
    return NextResponse.json({ redirect: "/account/orders?submitted=1" });
  }

  const stripe = getStripe();
  if (!stripe) throw new HttpError(503, "Card payments aren't configured on this server");

  const origin = request.nextUrl.origin;
  const checkout = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: session.email,
    line_items: items.map(({ game, price }) => ({
      quantity: 1,
      price_data: { currency: "pkr", unit_amount: price * 100, product_data: { name: game.title } },
    })),
    metadata: { uid: session.uid },
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart`,
  });
  await createOrders({ method: "card", status: ORDER_STATUS.AWAITING_PAYMENT, reference: checkout.id });
  return NextResponse.json({ url: checkout.url });
});
