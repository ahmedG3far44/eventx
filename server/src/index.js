import express from "express";
import cors from "cors";
import originOptions from "./configs/origins.js";
import indexRouter from "./routes/index.js";
import cookieParser from "cookie-parser";

import { connectDB } from "./configs/database.js";
import { env } from "./configs/env.js";

const app = express();
const PORT = env.PORT;
const ENV = env.NODE_ENV;

let dbConnection = null;
const getDBConnection = () => {
  if (!dbConnection) {
    dbConnection = connectDB().catch((err) => {
      dbConnection = null;
      throw err;
    });
  }
  return dbConnection;
};

export const ready = getDBConnection().catch((err) => {
  // Keep the rejection handled here; requests retry via getDBConnection().
  console.error("Initial database connection failed:", err.message);
});

// Wait for MongoDB before handling API requests so serverless errors are visible.
app.use(async (req, res, next) => {
  if (!req.path.startsWith("/api")) {
    return next();
  }
  try {
    await getDBConnection();
    next();
  } catch (err) {
    console.error("Database connection failed:", err.message);
    res.status(500).json({
      success: false,
      message: "Database connection failed. Check DATABASE_URL and Atlas access.",
    });
  }
});

app.use(cors(originOptions));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send(`<div>
      <h1>EventX API Server!!</h1>
      <p>Server is running in ${ENV} mode${process.env.VERCEL ? " on Vercel" : ` on port ${PORT}`}</p>
      <p>Visit <a href="http://localhost:5173">EventX Client</a> to access the client application.</p>
      </div>`);
});

app.use("/api", indexRouter);

app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

if (!process.env.VERCEL) {
  getDBConnection()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`server is running in ${ENV} on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Failed to start server:", err.message);
      process.exit(1);
    });
}

export default app;
