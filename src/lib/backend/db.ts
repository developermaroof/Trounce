import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI || "";

declare global {
  var mongooseCache: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
}

let cached = global.mongooseCache;
if (!cached) {
  cached = global.mongooseCache = { conn: null, promise: null };
}

export async function connectDB(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI (or MONGO_URI) is not set");
  }
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      // Fail in 8s instead of 30s, so a sleeping database shows an error quickly.
      serverSelectionTimeoutMS: 8000,
    });
  }
  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Don't cache a rejected promise — otherwise a single failed connection
    // (DB briefly down, DNS blip) wedges every later request until the server
    // is restarted. Clear it so the next call retries a fresh connection.
    cached.promise = null;
    throw err;
  }
  return cached.conn;
}
