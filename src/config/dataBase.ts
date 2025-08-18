import mongoose, { Mongoose } from "mongoose";

const MONGO_URI = process.env.MONGO_URI || "";

if (!MONGO_URI) {
  throw new Error("⚠️ Please define the MONGO_URI environment variable");
}

// Declare a type for cached connection
interface Cached {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

// Extend global type to store cached connection
declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: Cached | undefined;
}

let cached: Cached = global.mongooseCache || { conn: null, promise: null };

export async function connectDB(): Promise<Mongoose> {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGO_URI, { bufferCommands: false })
      .then((m) => m);
  }

  cached.conn = await cached.promise;
  global.mongooseCache = cached; // Save cache in global object

  return cached.conn;
}
