import Stripe from "stripe";
import Cart from "../models/Cart";
import Order from "../models/Order";
import { ORDER_STATUS } from "./constants";

let stripe;
export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  stripe ??= new Stripe(process.env.STRIPE_SECRET_KEY);
  return stripe;
}

/** Applies a discount to each item, rounding to whole rupees. */
export function priceItems(games, discount) {
  return games.map((game) => ({
    game,
    price: Math.round(game.price * (1 - discount)),
  }));
}

/** Marks the orders created for a Stripe session as paid and empties those games from the cart. */
export async function fulfillStripeSession(sessionId) {
  const orders = await Order.find({ reference: sessionId, status: ORDER_STATUS.AWAITING_PAYMENT }).lean();
  if (!orders.length) return 0;
  await Order.updateMany({ reference: sessionId, status: ORDER_STATUS.AWAITING_PAYMENT }, { status: ORDER_STATUS.PAID });
  await Cart.deleteMany({ uid: orders[0].uid, game: { $in: orders.map((o) => o.game) } });
  return orders.length;
}
