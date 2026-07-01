import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const allContributorsPath = path.join(__dirname, "../../../.all-contributorsrc");

let statsCache = null;
let lastFetchTime = 0;
const CACHE_DURATION = 12 * 60 * 60 * 1000; // 12 hours in milliseconds

export const getStats = async (req, res) => {
  const currentTime = Date.now();

  if (statsCache && (currentTime - lastFetchTime < CACHE_DURATION)) {
    return res.status(200).json(statsCache);
  }

  try {
    // 1. Read contributors from local .all-contributorsrc
    let contributors = [];
    if (fs.existsSync(allContributorsPath)) {
      const fileContent = fs.readFileSync(allContributorsPath, "utf-8");
      const rcData = JSON.parse(fileContent);
      contributors = rcData.contributors || [];
    }

    // 2. Fetch repo statistics from GitHub API
    let stars = 500;
    try {
      const response = await fetch("https://api.github.com/repos/digitomize/digitomize", {
        headers: {
          "User-Agent": "Digitomize-Backend",
        },
      });
      if (response.ok) {
        const repoData = await response.json();
        stars = repoData.stargazers_count || 500;
      }
    } catch (apiError) {
      console.error("Failed to fetch statistics from GitHub API:", apiError.message);
    }

    // 3. Construct payload and update cache
    statsCache = {
      stars,
      contributorsCount: contributors.length,
      views: "80k+",
      linkedin: "1100+",
      contributors,
    };
    lastFetchTime = currentTime;

    return res.status(200).json(statsCache);
  } catch (error) {
    console.error("Error in getStats controller:", error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
