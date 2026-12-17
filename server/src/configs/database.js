import mongoose from "mongoose";
import { env } from "./env.js";

let connectionPromise = null;

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(env.DATABASE_URL, {
        serverSelectionTimeoutMS: 10000,
      })
      .then((connection) => {
        console.log("MongoDB Connected Success...");
        return connection;
      })
      .catch((err) => {
        // Allow a future request/cold start to retry.
        connectionPromise = null;
        throw err;
      });
  }

  return connectionPromise;
};
