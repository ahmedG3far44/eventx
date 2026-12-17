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

// Cache the DB connection promise across serverless cold starts / hot invocations.
let dbConnection;
export const ready = (dbConnection = connectDB());

if (!process.env.VERCEL) {
  dbConnection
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
