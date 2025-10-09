import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import logger from "./utils/logger.js";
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

// Handling uncaught exception
process.on("uncaughtException", (err) => {
  logger.error(`Error: ${err.message}`);
  logger.error("Shutting down due to uncaught exception");
  process.exit(1);
});

logger.info(process.env.TEST);
async function main() {
  try {
    logger.info("Pinging...");
    await fetchContestsData();
    logger.success("Pong!");
  } catch (error) {
    logger.error("Error pinging the server:", error);
  }
}

async function setupUserServer() {
  // console.log(process.env.FIREBASE_CREDENTIALS);
  logger.info("ok");
  // Get the Firebase service account JSON from the environment variable
  const firebaseCredentials = JSON.parse(process.env.FIREBASE_CREDENTIALS);
  // console.log(firebaseCredentials);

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
        logger.error("Error Pinging", error);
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

    // Use MONGO_URI (or fall back to MONGODB_URL) from environment
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URL;
    logger.info(`Mongo URI is ${mongoUri ? 'present' : 'missing'}`);
    if (!mongoUri) {
      logger.error('MONGO_URI and MONGODB_URL are not set. Create a .env in the backend folder or set the environment variable.');
      process.exit(1);
    }
    await mongoose.connect(mongoUri);
    logger.success("MongoDB Connected.");

    await setupUserServer();
    await setupContestServer();
    await setupHackathonServer();

    // Handle unhandled routes
    app.all("*", (req, res, next) => {
      res.status(404).json({ error: `${req.originalUrl} route not found` });
    });

    const servers = [];
    servers.push("User");
    servers.push("Contest");
    servers.push("Hackathon");

  logger.info("┌──────────────────────────────────┐");
    if (servers.length > 0) {
      for (const server of servers) {
  logger.info("│ Server active:", server.padEnd(18) + "│");
      }
  logger.info("├──────────────────────────────────┤");
    }
    const port = process.env.PORT || 3000;
    appServer = app.listen(port, () => {
      logger.info(`│ Server listening on port ${port}`.padEnd(35) + "│");
      logger.info("└──────────────────────────────────┘");
    });
  } catch (err) {
    logger.error("Error starting servers:", err);
  }
}
async function startServersDev() {
  try {
    app.use(cors());
    app.use(bodyParser.json());

    // Use MONGO_URI (or fall back to MONGODB_URL) from environment
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URL;
    logger.info(`Mongo URI is ${mongoUri ? 'present' : 'missing'}`);
    if (!mongoUri) {
      logger.error('MONGO_URI and MONGODB_URL are not set. Create a .env in the backend folder or set the environment variable.');
      process.exit(1);
    }
    await mongoose.connect(mongoUri);
    logger.success("MongoDB Connected.");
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

    // Handle unhandled routes
    app.all("*", (req, res, next) => {
      res.status(404).json({ error: `${req.originalUrl} route not found` });
    });

  logger.info("┌──────────────────────────────────┐");
    if (servers.length > 0) {
      for (const server of servers) {
  logger.info("│ Server active:", server.padEnd(18) + "│");
      }
  logger.info("├──────────────────────────────────┤");
    }
    const port = process.env.PORT || 3000;
    appServer = app.listen(port, () => {
      logger.info(`│ Server listening on port ${port}`.padEnd(35) + "│");
      logger.info("└──────────────────────────────────┘");
    });
  } catch (err) {
    logger.error("Error starting servers:", err);
  }
}

if (process.env.NODE_ENV === "development") {
  startServersDev();
} else if (process.env.NODE_ENV === "production") {
  startServersProduction();
} else {
  logger.error("Error: NODE_ENV not set.");
}

// Handling unhandled server errors
process.on("unhandledRejection", (err) => {
  logger.error(`Error: ${err.message}`);
  logger.error("Shutting down the server due to Unhandled promise rejection");

  appServer.close(() => {
    process.exit(1);
  });
});
