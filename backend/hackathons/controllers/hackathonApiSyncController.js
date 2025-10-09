import dotenv from "dotenv";
import { UpcomingHackathon, AllHackathon } from "../models/Hackathon.js";
import devfolioHackathons from "./platforms/devfolioController.js";
import devpostHackathons from "./platforms/devpostController.js";
import unstopHackathons from "./platforms/unstopController.js";

dotenv.config({ path: "../../.env" });

/**
 * Clear expired hackathons from UpcomingHackathon collection
 */
async function clearUpcoming() {
  try {
    const currentTime = Math.floor(Date.now() / 1000);
    const result = await UpcomingHackathon.deleteMany({
      registerationEndTimeUnix: { $lt: currentTime }
    });
    console.log(`✅ Cleared ${result.deletedCount} expired hackathons from UpcomingHackathon.`);
  } catch (err) {
    console.error("❌ Failed to clear expired hackathons from UpcomingHackathon:");
    console.error(err);
  }
}

/**
 * Add fetched hackathons to MongoDB collections
 * @param {Array} hackathons - List of hackathons
 * @param {String} platform - Platform name
 */
async function addToDB(hackathons, platform) {
  try {
    hackathons.sort((a, b) => a.registerationStartTimeUnix - b.registerationStartTimeUnix);

    // Add to UpcomingHackathon
    try {
      await UpcomingHackathon.insertMany(hackathons, { ordered: false });
      console.log(`✅ Added hackathons to UpcomingHackathon for ${platform}`);
    } catch (upcomingErr) {
      if (upcomingErr.code === 11000) {
        console.warn(`⚠️  Duplicate entries in UpcomingHackathon for ${platform}`);
      } else {
        console.error(`❌ Error adding to UpcomingHackathon for ${platform}:`);
        console.error(upcomingErr);
      }
    }

    // Add to AllHackathon
    try {
      await AllHackathon.insertMany(hackathons, { ordered: false });
      console.log(`✅ Added hackathons to AllHackathon for ${platform}`);
    } catch (allErr) {
      if (allErr.code === 11000) {
        console.warn(`⚠️  Duplicate entries in AllHackathon for ${platform}`);
      } else {
        console.error(`❌ Error adding to AllHackathon for ${platform}:`);
        console.error(allErr);
      }
    }

  } catch (err) {
    console.error(`❌ Unexpected error while processing hackathons for ${platform}:`);
    console.error(err);
  }
}

/**
 * Sync hackathons from APIs to MongoDB
 */
async function syncHackathons() {
  try {
    console.log("===============================================");
    console.log("🔄 Syncing Hackathon Data | API → MongoDB");
    console.log("===============================================");

    await clearUpcoming();

    console.log("┌────────────── Devfolio ──────────────┐");
    try {
      const devfolioData = await devfolioHackathons.devfolio_c();
      await addToDB(devfolioData, "Devfolio");
    } catch (err) {
      console.error("❌ Failed to sync Devfolio hackathons:");
      console.error(err);
    }

    console.log("┌────────────── Devpost ───────────────┐");
    try {
      const devpostData = await devpostHackathons.devpost_c();
      await addToDB(devpostData, "Devpost");
    } catch (err) {
      console.error("❌ Failed to sync Devpost hackathons:");
      console.error(err);
    }

    console.log("┌────────────── Unstop ────────────────┐");
    try {
      const unstopData = await unstopHackathons.unstop_c();
      await addToDB(unstopData, "Unstop");
    } catch (err) {
      console.error("❌ Failed to sync Unstop hackathons:");
      console.error(err);
    }

    console.log("===============================================");
    console.log("✅ All Hackathons Synced Successfully.");
    console.log("===============================================");

  } catch (error) {
    console.error("❌ General failure during hackathon sync:");
    console.error(error);
  }
}

export default {
  syncHackathons,
};
