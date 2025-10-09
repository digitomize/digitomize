import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import dataSyncer from "./contest/controllers/DataSyncController.js";
import contestSyncer from "./contest/controllers/contestController.js";
import contestRoutes from "./contest/routes/contestRoutes.js";
import communityRoutes from "./community/routes/communityRoutes.js";
import userRoutes from "./users/routes/userRoutes.js";
import adminRoutes from "./users/routes/adminRoutes.js";
import bodyParser from "body-parser";
import fetchContestsData from "./fetchContests.js";
import admin from "firebase-admin";
import { routeLogging } from "./users/middlewares/authMiddleware.js";
import sheetRoutes from "./DSA_sheets/routes/sheetRoutes.js";
import questionRoutes from "./DSA_sheets/routes/questionRoutes.js";
import potdRoutes from "./potd/routes/potdRoutes.js";
import hackathonAPISyncer from "./hackathons/controllers/hackathonApiSyncController.js";
import hackathonDBSyncer from "./hackathons/controllers/hackathonDbSyncController.js";
import hackathonRoutes from "./hackathons/routes/hackathonRoutes.js";

dotenv.config();
const app = express();
let appServer;

if (process.env.NODE_ENV === "production") {
  app.use(routeLogging);
}

// Global Express Error Handler Middleware
// This catches errors thrown in async route handlers and prevents server crash.
const errorHandler = (err, req, res, next) => {
  // Check specifically for malformed JSON body errors
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error("[Global Error] Bad Request: Malformed JSON body.");
    return res.status(400).json({ success: false, error: "Bad Request: Malformed JSON body." });
  }

  console.error(`[Global Error] Path: ${req.originalUrl}, Method: ${req.method}`);
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Send a structured error response to the client
  res.status(statusCode).json({
    success: false,
    error: message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined, // Only expose stack in dev
  });
};


// Handling uncaught exception (for synchronous errors outside Express context)
process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  console.log("Shutting down due to uncaught exception");
  process.exit(1);
});

console.log(process.env.TEST);
async function main() {
  try {
    console.log("Pinging...");
    await fetchContestsData();
    console.log("Pong!");
  } catch (error) {
    console.error("Error pinging the server:", error);
  }
}

async function setupUserServer() {
  console.log("ok");
  let firebaseCredentials;
  try {
    // Safely parse the Firebase service account JSON from the environment variable
    if (!process.env.FIREBASE_CREDENTIALS) {
      throw new Error("FIREBASE_CREDENTIALS environment variable is missing.");
    }
    firebaseCredentials = JSON.parse(process.env.FIREBASE_CREDENTIALS);
  } catch (err) {
    console.error("FATAL: Could not parse FIREBASE_CREDENTIALS:", err.message);
    // If Firebase setup is critical (which it usually is for user routes), we must exit.
    process.exit(1); 
  }

  admin.initializeApp({
    credential: admin.credential.cert(firebaseCredentials),
  });
  // Set up user routes
  app.use("/user", userRoutes);
  app.use("/admin", adminRoutes);
  app.use("/sheets", sheetRoutes);
  app.use("/questions", questionRoutes);
}

async function setupExtensionServer() {
  app.use("/potd", potdRoutes);
}

async function setupContestServer() {
  await dataSyncer.syncContests();
  setInterval(dataSyncer.syncContests, 90 * 60 * 1000);

  // Update contests data and sync contests data at regular intervals
  await contestSyncer.updateContests();
  setInterval(contestSyncer.updateContests, 60 * 60 * 1000);

  // Pinging the server every 13 minutes
  setInterval(
    async () => {
      try {
        await main();
        console.log("<=======Sent GET request to AWAKE");
      } catch (error) {
        console.error("Error Pinging", error);
      }
    },
    13 * 60 * 1000,
  );

  // Set up contest routes
  app.use("/contests", contestRoutes);
}

async function setupCommunityServer() {
  app.use("/community", communityRoutes);
}

async function setupHackathonServer() {
  await hackathonAPISyncer.syncHackathons();
  setInterval(hackathonAPISyncer.syncHackathons, 90 * 60 * 1000);

  // Update contests data and sync contests data at regular intervals
  await hackathonDBSyncer.updateHackathons();
  setInterval(hackathonDBSyncer.updateHackathons, 60 * 60 * 1000);

  // Set up hackathon routes
  app.use("/hackathons", hackathonRoutes);
}

async function startServersProduction() {
  try {
    app.use(cors());
    app.use(bodyParser.json());

    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB Connected.");

    await setupUserServer();
    await setupContestServer();
    await setupHackathonServer();

    // Route Handlers must come before the 404 handler
    // Handle unhandled routes (404)
    app.all("*", (req, res, next) => {
      res.status(404).json({ error: `${req.originalUrl} route not found` });
    });
    
    // Centralized error handler
    app.use(errorHandler);

    const servers = [];
    servers.push("User");
    servers.push("Contest");
    servers.push("Hackathon");

    console.log("┌──────────────────────────────────┐");
    if (servers.length > 0) {
      for (const server of servers) {
        console.log("│ Server active:", server.padEnd(18) + "│");
      }
      console.log("├──────────────────────────────────┤");
    }
    const port = process.env.PORT || 3000;
    appServer = app.listen(port, () => {
      console.log(`│ Server listening on port ${port}`.padEnd(35) + "│");
      console.log("└──────────────────────────────────┘");
    });
  } catch (err) {
    console.log("Error starting servers:", err);
  }
}

async function startServersDev() {
  try {
    app.use(cors());
    app.use(bodyParser.json());

    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB Connected.");
    const servers = [];
    if (process.env.USERS === "true") {
      await setupUserServer();
      servers.push("User");
      await setupCommunityServer();
      servers.push("Community");
      await setupExtensionServer();
      servers.push("Extension");
    }
    if (process.env.CONTESTS === "true") {
      await setupContestServer();
      servers.push("Contest");
    }
    if (process.env.HACKATHONS === "true") {
      await setupHackathonServer();
      servers.push("Hackathon");
    }

    // Route Handlers must come before the 404 handler
    // Handle unhandled routes (404)
    app.all("*", (req, res, next) => {
      res.status(404).json({ error: `${req.originalUrl} route not found` });
    });

    // Centralized error handler
    app.use(errorHandler);

    console.log("┌──────────────────────────────────┐");
    if (servers.length > 0) {
      for (const server of servers) {
        console.log("│ Server active:", server.padEnd(18) + "│");
      }
      console.log("├──────────────────────────────────┤");
    }
    const port = process.env.PORT || 3000;
    appServer = app.listen(port, () => {
      console.log(`│ Server listening on port ${port}`.padEnd(35) + "│");
      console.log("└──────────────────────────────────┘");
    });
  } catch (err) {
    console.log("Error starting servers:", err);
  }
}

if (process.env.NODE_ENV === "development") {
  startServersDev();
} else if (process.env.NODE_ENV === "production") {
  startServersProduction();
} else {
  console.log("Error: NODE_ENV not set.");
}

// Handling unhandled server errors (for Unhandled Promise Rejections)
process.on("unhandledRejection", (err) => {
  console.log(`Error: ${err.message}`);
  console.log("Shutting down the server due to Unhandled promise rejection");

  appServer.close(() => {
    process.exit(1);
  });
});
