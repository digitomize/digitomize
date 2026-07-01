import https from "https";

async function codechef_u (username) {
  if (!username) {
    return null;
  }
  try {
    const profileUrl = `https://www.codechef.com/users/${username}`;

    const response = await new Promise((resolve, reject) => {
      https
        .get(profileUrl, (res) => {
          let data = "";
          res.on("data", (chunk) => {
            data += chunk;
          });
          res.on("end", () => {
            resolve(data);
          });
        })
        .on("error", (error) => {
          reject(error);
        });
    });

    const regex = /jQuery.extend\(Drupal\.settings,\s*({[^;]+})\);/;
    const match = regex.exec(response);
    if (match) {
      const jsonString = match[1].replace(/\/\/.*/g, ""); // Remove single-line comments
      const userInfo = JSON.parse(jsonString);

      if (
        userInfo.date_versus_rating &&
        userInfo.date_versus_rating.all &&
        userInfo.date_versus_rating.all.length > 0
      ) {
        const allContests = userInfo.date_versus_rating.all;
        // console.log("LENGTH::", allContests.length);
        const lastContest = allContests[allContests.length - 1];
        const lastContestRating = lastContest.rating;

        let stars;
        if (lastContestRating <= 1399) {
          stars = 1;
        } else if (lastContestRating >= 1400 && lastContestRating <= 1599) {
          stars = 2;
        } else if (lastContestRating >= 1600 && lastContestRating <= 1799) {
          stars = 3;
        } else if (lastContestRating >= 1800 && lastContestRating <= 1999) {
          stars = 4;
        } else if (lastContestRating >= 2000 && lastContestRating <= 2199) {
          stars = 5;
        } else if (lastContestRating >= 2200 && lastContestRating <= 2499) {
          stars = 6;
        } else if (lastContestRating >= 2500) {
          stars = 7;
        }

        // Parse solved problems from HTML
        const solvedProblems = new Set();
        const startIdx = response.indexOf('class="rating-data-section problems-solved"');
        if (startIdx !== -1) {
          const rest = response.substring(startIdx);
          const endIdx = rest.indexOf('</section>');
          const sectionContent = endIdx !== -1 ? rest.substring(0, endIdx) : rest;
          
          const problemRegex = /style="font-size:\s*12px";?\s*>\s*([^<]+)\s*<\/span>/g;
          let pMatch;
          while ((pMatch = problemRegex.exec(sectionContent)) !== null) {
            const problem = pMatch[1].trim();
            if (problem && problem !== "," && problem !== "&nbsp;") {
              solvedProblems.add(problem);
            }
          }
        }

        return {
          attendedContestsCount: allContests.length,
          handle: username,
          rating: lastContestRating,
          rank: `${stars} star`,
          totalQuestions: solvedProblems.size,
          easyQuestions: 0,
          mediumQuestions: 0,
          hardQuestions: 0,
          allContests: allContests,
        };
      } else {
        throw new Error("User has no contest data");
      }
    } else {
      throw new Error("User info not found on the page");
    }
  } catch (error) {
    console.error("Error fetching user info:", error.message);
    return null;
  }
}

export { codechef_u };
