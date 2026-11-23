import mongoose from "mongoose";
import connectDB from "./mongodb";
import Game from "../models/Game";

const SORTS = {
  newest: { createdAt: -1 },
  price_asc: { price: 1, createdAt: -1 },
  price_desc: { price: -1, createdAt: -1 },
  title: { title: 1 },
};

// Plain JSON so the result can be passed to client components.
const plain = (docs) => JSON.parse(JSON.stringify(docs, (k, v) => (k === "_id" || k === "__v" ? undefined : v)));
const withId = (doc) => ({ ...doc, id: doc._id.toString() });

/** Approved games for the storefront. */
export async function getCatalog({ q, category, free, type, sort, limit } = {}) {
  await connectDB();
  const filter = { status: "Approved" };
  if (category) filter.category = category;
  if (type) filter.type = type;
  if (free === true) filter.price = 0;
  if (free === false) filter.price = { $gt: 0 };
  if (q) filter.title = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };

  let query = Game.find(filter).sort(SORTS[sort] || SORTS.newest);
  if (limit) query = query.limit(limit);
  return plain((await query.lean()).map(withId));
}

export async function getApprovedGame(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectDB();
  const game = await Game.findOne({ _id: id, status: "Approved" }).lean();
  return game ? plain(withId(game)) : null;
}
