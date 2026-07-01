import https from "https";

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      let data = "";
      response.on("data", (chunk) => {
        data += chunk;
      });
      response.on("end", () => {
        try {
          resolve(JSON.parse(data));
        } catch (error) {
          resolve(null);
        }
      });
    }).on("error", (error) => {
      resolve(null);
    });
  });
}

async function codeforces_u (handle) {
  if (!handle) {
    return null;
  }
  try {
    const infoUrl = `https://codeforces.com/api/user.info?handles=${handle}`;
    const ratingUrl = `https://codeforces.com/api/user.rating?handle=${handle}`;
    const statusUrl = `https://codeforces.com/api/user.status?handle=${handle}`;

    const [userInfo, userRatingInfo, userStatusInfo] = await Promise.all([
      fetchJson(infoUrl),
      fetchJson(ratingUrl),
      fetchJson(statusUrl),
    ]);

    if (!userInfo || userInfo.status !== "OK" || userInfo.result.length === 0) {
      return null;
    }

    const userObj = userInfo.result[0];
    const handleName = userObj.handle;
    const rating = userObj.rating || 0;
    const rank = userObj.rank || "none";

    let attendedContestsCount = 0;
    let allContests = [];
    if (userRatingInfo && userRatingInfo.status === "OK") {
      attendedContestsCount = userRatingInfo.result.length;
      allContests = userRatingInfo.result.map((c) => ({
        name: c.contestName,
        rating: c.newRating,
        rank: String(c.rank),
        code: String(c.contestId),
        end_date: new Date(c.ratingUpdateTimeSeconds * 1000).toISOString(),
      }));
    }

    let totalQuestions = 0;
    if (userStatusInfo && userStatusInfo.status === "OK") {
      const solvedProblems = new Set();
      userStatusInfo.result.forEach((sub) => {
        if (
          sub.verdict === "OK" &&
          sub.problem &&
          sub.problem.contestId &&
          sub.problem.index
        ) {
          solvedProblems.add(`${sub.problem.contestId}-${sub.problem.index}`);
        }
      });
      totalQuestions = solvedProblems.size;
    }

    return {
      handle: handleName,
      rating,
      rank,
      attendedContestsCount,
      totalQuestions,
      easyQuestions: 0,
      mediumQuestions: 0,
      hardQuestions: 0,
      allContests,
    };
  } catch (error) {
    console.error("Error in codeforces_u:", error);
    return null;
  }
}

export { codeforces_u };
