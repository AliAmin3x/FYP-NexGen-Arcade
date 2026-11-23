import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "./mongodb";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions, verifySessionToken } from "./auth";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const badRequest = (msg) => new HttpError(400, msg);
export const notFound = (msg = "Not found") => new HttpError(404, msg);

export async function getSession(request) {
  return verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
}

/** Returns the session or throws 401/403. Pass roles to restrict access. */
export async function requireSession(request, roles) {
  const session = await getSession(request);
  if (!session) throw new HttpError(401, "Please sign in first");
  if (roles && !roles.includes(session.role)) throw new HttpError(403, "You don't have access to this");
  return session;
}

/**
 * Wraps a route handler: connects to MongoDB and turns thrown errors into JSON responses.
 * Unexpected errors are logged and returned as a generic 500.
 */
export function route(handler, { db = true } = {}) {
  return async (request, context) => {
    try {
      if (db) await connectDB();
      return await handler(request, context);
    } catch (err) {
      if (err instanceof HttpError) {
        return NextResponse.json({ error: err.message }, { status: err.status });
      }
      if (err instanceof mongoose.Error.ValidationError) {
        const first = Object.values(err.errors)[0];
        return NextResponse.json({ error: first?.message || "Invalid data" }, { status: 400 });
      }
      if (err instanceof mongoose.Error.CastError) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      console.error(err);
      return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
    }
  };
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw badRequest("Invalid JSON body");
  }
}

export function assertObjectId(id) {
  if (!mongoose.isValidObjectId(id)) throw notFound();
}

/** Converts a lean Mongo document into a plain object with a string `id`. */
export function serialize(doc) {
  if (!doc) return doc;
  const { _id, __v, ...rest } = doc;
  return { id: _id.toString(), ...rest };
}

export async function withSessionCookie(response, user) {
  response.cookies.set(SESSION_COOKIE, await createSessionToken(user), sessionCookieOptions());
  return response;
}

export function clearSessionCookie(response) {
  response.cookies.set(SESSION_COOKIE, "", sessionCookieOptions(0));
  return response;
}

export function toSessionUser(user) {
  return { uid: user._id.toString(), email: user.email, username: user.username, role: user.role };
}
