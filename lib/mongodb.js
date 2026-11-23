import mongoose from "mongoose";

// Reuse the connection across hot reloads in dev and across invocations on serverless.
const cached = (global.mongoose ??= { conn: null, promise: null });

export default async function connectDB() {
  if (cached.conn) return cached.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set (see .env.local.example)");

  cached.promise ??= mongoose.connect(uri, { bufferCommands: false }).catch((err) => {
    cached.promise = null;
    throw err;
  });
  cached.conn = await cached.promise;
  return cached.conn;
}
