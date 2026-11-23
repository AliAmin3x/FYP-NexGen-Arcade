import "../models/Game"; // registers the model used by populate("game")
import Cart from "../models/Cart";
import Favorite from "../models/Favorite";
import Order from "../models/Order";
import { ORDER_STATUS } from "./constants";
import { serialize } from "./api";

const OWNED_STATUSES = [ORDER_STATUS.PAID, ORDER_STATUS.PENDING_REVIEW];

/** Ids (as strings) of games the user owns or has a payment under review for. */
export async function getOwnedGameIds(uid) {
  const ids = await Order.distinct("game", { uid, status: { $in: OWNED_STATUSES } });
  return new Set(ids.map(String));
}

/** Cart or wishlist entries joined with their game. Entries whose game was removed are dropped. */
async function listEntries(Model, uid) {
  const entries = await Model.find({ uid }).sort({ createdAt: -1 }).populate("game").lean();
  return entries
    .filter((e) => e.game && e.game.status === "Approved")
    .map((e) => ({ id: e._id.toString(), game: serialize(e.game) }));
}

export const listCart = (uid) => listEntries(Cart, uid);
export const listWishlist = (uid) => listEntries(Favorite, uid);
