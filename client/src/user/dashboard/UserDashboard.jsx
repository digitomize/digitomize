import { useState, useEffect } from "react";
import { Link, useLocation, useOutletContext } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Done, PriorityHigh } from "@mui/icons-material";

import { useUserAuth } from "../../context/UserAuthContext";
import NewNavbar from "../../components/globals/Navbar/NewNavbar.jsx";
import LoadingScreen from "../../components/globals/LoadingScreen.jsx";
import UserCard from "../Profile/components/UserCard.jsx";
import ContestCard from "../components/ContestCard.jsx";
import { MetaData } from "../../components/CustomComponents.jsx";
import { navLinks } from "./dashboardLinks.js";
import { userDashboardDetails } from "../../../api";

const backendUrl = import.meta.env.VITE_REACT_APP_BACKEND_URL;

export default function UserDashboard() {
  const { setIsLoading } = useOutletContext(); // Global loader
  const [userData, setUserData] = useState(null);
  const [contest, setContest] = useState([]);
  const { user } = useUserAuth();
  const location = useLocation();

  // Profile completion steps
  const profileSteps = {
    addSkills: {
      text: "Elevate your profile with new skills.",
      completed: userData?.personal_data?.skills?.length > 0,
      score: 20,
      link: "career",
    },
    addSocialMedia: {
      text: "Connect with your audience by adding social media links.",
      completed:
        userData?.social?.linkedin?.length > 0 ||
        userData?.social?.github?.length > 0 ||
        userData?.social?.twitter?.length > 0 ||
        userData?.social?.instagram?.length > 0 ||
        userData?.social?.facebook?.length > 0,
      score: 20,
      link: "career",
    },
    addBio: {
      text: "Craft a compelling bio to make a lasting impression.",
      completed: userData?.personal_data?.bio?.data?.length > 0,
      score: 20,
      link: "profile",
    },
    addRatings: {
      text: "Add your ratings to showcase your competitive spirit.",
      completed:
        userData?.ratings?.codechef?.data?.length > 0 ||
        userData?.ratings?.codeforces?.data?.length > 0 ||
        userData?.ratings?.leetcode?.data?.length > 0 ||
        userData?.ratings?.geeksforgeeks?.data?.length > 0,
      score: 40,
      link: "ratings",
    },
  };

  // Fetch user dashboard data
  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const temp = await userDashboardDetails();
        setUserData(temp.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [user]);

  // Fetch upcoming contests
  useEffect(() => {
    async function getContest() {
      if (!userData) return;
      let url = `${backendUrl}/contests`;
      if (userData?.personal_data?.preferences?.contest_notifs) {
        const preferences = userData.personal_data.preferences.contest_notifs;
        const platforms = Object.keys(preferences).filter(
          (platform) => preferences[platform]
        );
        if (platforms.length > 0) {
          url += `?host=${platforms.join("&")}`;
        }
      }
      try {
        const response = await fetch(url);
        const data = await response.json();
        setContest(data.results.slice(0, 3));
      } catch (error) {
        console.error("Error fetching contests:", error);
      }
    }
    getContest();
  }, [userData]);

  if (!userData) return <LoadingScreen />;

  return (
    <>
      <MetaData path="u/dashboard" />
      <ToastContainer />
      <NewNavbar />

      <div className="w-10/12 mx-auto my-4 max-sm:px-3 font-['Geist']">
        <h1 className="pb-4 normal-case text-[#EBEBEB] text-5xl">
          Heyy {userData.personal_data.name.slice(0, 20)}
        </h1>

        <div className="flex sm:flex-row flex-col sm:space-x-12 gap-6">
          {/* Left: User Card */}
          <div className="sm:w-[40%]">
            <UserCard
              username={userData.personal_data.username}
              name={userData.personal_data.name.slice(0, 20)}
              picture={userData.personal_data.picture}
              bio={userData.personal_data.bio.data}
              phoneNumber={userData.personal_data.phoneNumber}
              role={userData.personal_data.role}
              social={userData.social}
              skills={userData.personal_data.skills}
            />
          </div>

          {/* Right: Profile Steps + Settings + Contests */}
          <div className="sm:w-[60%]">
            {/* Profile Steps */}
            <div className="mb-4">
              <h1 className="my-0 text-4xl">Profile</h1>
              <p className="text-sm my-2 text-gray-400">
                <i>Enhance your profile today! See the suggestions below:</i>
              </p>
              <div className="flex flex-row gap-4">
                <div>
                  {Object.keys(profileSteps).map((step, i) => {
                    const { text, completed, score, link } = profileSteps[step];
                    return (
                      <div className="flex items-center gap-2 my-2" key={i}>
                        {completed ? (
                          <Done htmlColor="#00FF00" />
                        ) : (
                          <PriorityHigh htmlColor="red" />
                        )}
                        <p className="text-xs">
                          <Link to={link} className="underline decoration-dotted">
                            {text}
                          </Link>{" "}
                          - <i> {score}% </i>
                        </p>
                      </div>
                    );
                  })}
                </div>
                <div>
                  {/* Radial Progress */}
                  {(() => {
                    let sum = 0;
                    Object.keys(profileSteps).forEach((step) => {
                      const { score, completed } = profileSteps[step];
                      if (completed) sum += score;
                    });
                    return (
                      <div
                        key="radial-progress"
                        className={`radial-progress ${
                          sum > 70
                            ? "text-[#00FF00]"
                            : sum > 50
                            ? "text-green-600"
                            : "bg-gray-900"
                        }`}
                        style={{
                          "--value": sum,
                          "--size": "6rem",
                          "--thickness": "1rem",
                        }}
                        role="progressbar"
                      >
                        {sum}%
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Settings */}
            <div>
              <h1 className="my-0 text-4xl">Settings</h1>
              <div className="my-2 flex flex-row w-11/12 lg:justify-between justify-around flex-wrap gap-y-4">
                {navLinks.map((data, index) => (
                  <Link to={data.path} key={index}>
                    <div className="flex bg-cardsColor flex-col border border-solid sm:rounded-[12px] rounded-[5px] sm:py-3 sm:px-5 max-sm:py-2 max-sm:px-4 space-y-[5px] sm:justify-center justify-between items-center border-[#EBEBEB]">
                      <img src={data.icon} alt={data.title} className="w-8" />
                      <p className="capitalize font-[500] sm:text-[16px] max-sm:text-[10px] text-[#EBEBEB]">
                        {data.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contests */}
            <div className="w-full">
              <h1 className="mt-8 text-4xl">Contests</h1>
              {userData?.personal_data?.preferences?.contest_notifs && (
                <p className="text-sm my-2 text-gray-400">
                  Displaying upcoming contests from your{" "}
                  <Link to={"preferences"} className="underline">
                    preferred list
                  </Link>
                  .
                </p>
              )}
              <div className="flex flex-row gap-7 flex-wrap">
                {contest.map((data, index) => (
                  <ContestCard data={data} key={index} />
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="w-full">
              <h1 className="mt-8 text-4xl">Projects</h1>
              <p>Coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
