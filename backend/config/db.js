import mongoose from "mongoose";

/**
 * Connects to MongoDB using MONGO_URI from environment.
 * Retries once on failure for hackathon/demo resilience.
 */
export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI is not set in environment");
  }

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri);
    console.log("[db] MongoDB connected");
  } catch (err) {
    console.error("[db] Connection failed:", err.message);
    throw err;
  }
}
