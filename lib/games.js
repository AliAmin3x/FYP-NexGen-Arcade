import Game from "../models/Game";
import { CATEGORIES, LISTING_TYPES } from "./constants";
import { badRequest } from "./api";

const EDITABLE_FIELDS = ["title", "description", "category", "price", "imageUrl", "type"];

/** Picks and validates the fields a developer may set on a game. */
export function pickGameFields(body, { partial = false } = {}) {
  const data = {};
  for (const field of EDITABLE_FIELDS) {
    if (body[field] !== undefined) data[field] = typeof body[field] === "string" ? body[field].trim() : body[field];
  }

  if (data.price !== undefined) {
    data.price = Number(data.price);
    if (!Number.isFinite(data.price) || data.price < 0) throw badRequest("Enter a valid price");
  }
  if (data.category !== undefined && !CATEGORIES.includes(data.category)) throw badRequest("Unknown category");
  if (data.type !== undefined && !LISTING_TYPES.some((t) => t.value === data.type)) throw badRequest("Unknown listing type");
  if (data.imageUrl !== undefined && !/^(https?:\/\/|\/)/.test(data.imageUrl)) {
    throw badRequest("Cover image must be a URL");
  }
  if (!partial) {
    for (const field of ["title", "description", "category", "price", "imageUrl"]) {
      if (data[field] === undefined || data[field] === "") throw badRequest(`${field} is required`);
    }
  }
  return data;
}

/** Loads an approved game or throws 404/400. */
export async function findPurchasableGame(id) {
  const game = await Game.findOne({ _id: id, status: "Approved" }).lean();
  if (!game) throw badRequest("This game isn't available");
  return game;
}

export function canManageGame(session, game) {
  return session && (session.role === "admin" || game.uid === session.uid);
}
