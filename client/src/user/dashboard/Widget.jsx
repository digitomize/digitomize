import { MetaData } from "../../components/CustomComponents";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import ShareModel from "../../components/share_model";
import LoadingScreen from "../../components/globals/LoadingScreen";
import { userDashboardDetails, userProfileDetails } from "../../../api";

export default function Widget() {
  const [loading, setLoading] = useState(true);
  const [linksArray, setLinksArray] = useState([]);
  const [backendUrl, setBackendUrl] = useState("");
  const [allSvgs, setAllSvgs] = useState("");
  const navigate = useNavigate();
  const { setIsLoading } = useOutletContext(); // Global loader

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const res = await userDashboardDetails();
        const RES = await userProfileDetails(res.data.personal_data?.username);
        const ratingsData = RES.data.ratings;
        const urlPrefix =
          import.meta.env.VITE_REACT_APP_BACKEND_URL +
          "/user/ratings/" +
          res.data.personal_data.username +
          "?";
        setBackendUrl(urlPrefix);

        for (const platform in ratingsData) {
          const { username, rating, attendedContestsCount } = ratingsData[platform];
          if (username && rating != null && attendedContestsCount != null) {
            setAllSvgs((a) => a + platform + "=1&");
            setLinksArray((arr) => {
              if (!arr.includes(platform)) {
                return [...arr, urlPrefix + platform + "=1&"];
              }
              return arr;
            });
          }
        }
      } catch (err) {
        console.error(err);
        navigate("/u/dashboard");
      } finally {
        setLoading(false);
        setIsLoading(false);
      }
    }
    fetchData();

    return () => {
      setLinksArray([]);
    };
  }, [navigate, setIsLoading]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (linksArray.length === 0) {
    return (
      <>
        <MetaData path="u/dashboard/widgets" />
        <div className="mt-[60px] w-full mx-auto h-full flex flex-col justify-center items-center gap-8 p-16">
          <h4 className="text-3xl">
            Add your contest data from the dashboard to access widgets
          </h4>
          <button
            className="btn sm:btn-sm md:btn-md lg:btn-lg bg-custom-blue text-[#fffff7]"
            onClick={() => navigate("/u/dashboard/ratings")}
          >
            Go to Dashboard
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <MetaData path="u/dashboard/widgets" />
      <HowToUse />
      <div className="widgets font-['Geist'] w-full">
        <h2 className="mt-4 text-[40px] -mb-8 max-sm:text-2xl font-bold normal-case text-white pt-[3.5rem] text-center md:pt-[2rem] lg:pt-[1rem]">
          Widgets
        </h2>
        <div className="flex flex-row flex-wrap justify-evenly items-center gap-2 w-full">
          {linksArray.map((link, i) => (
            <SVGImageContainer key={i} link={link} />
          ))}
        </div>
        {linksArray.length > 1 && (
          <SVGImageContainer height={1000} width={6000} link={backendUrl + allSvgs} />
        )}
      </div>
    </>
  );
}

const SVGImageContainer = ({ link, height = 300, width = 300 }) => {
  const [show, setShow] = useState(false);
  const close_model = () => setShow(false);

  return (
    <div className="mt-10 flex flex-col items-center">
      <img src={link} alt="Loading" height={height} width={width} />
      <button
        className="mt-2 btn sm:btn-sm max-sm:px-3 max-sm:py-2 md:btn-md lg:btn-md bg-custom-blue text-[#fffff7]"
        onClick={() => setShow(true)}
      >
        Share Widget
      </button>
      {show && <ShareModel contestLink={link} theme="" close_model={close_model} />}
    </div>
  );
};

const HowToUse = () => (
  <div className="font-['Geist'] items-center flex flex-col gap-[1.2rem]">
    <h2 className="text-[40px] max-sm:text-2xl font-bold normal-case text-white">How to use?</h2>
    <div className="sm:m-[10px] bg-cardsColor max-sm:m-4 flex flex-col items-center w-auto p-[32px] rounded-[10px] border border-solid border-[black] shadow-[0px_2px_12px_white]">
      <ol className="pl-[50px] list-decimal text-base">
        <li className="font-['Geist'] pl-[16px] mt-[24px] relative text-base leading-[20px]">
          <strong>Copy Widget Link</strong>
          <p>To obtain the link for the widget, select the 'Share Widget' button.</p>
        </li>
        <li className="font-['Geist'] pl-[16px] mt-[24px] relative text-base leading-[20px]">
          <strong>Paste the Link</strong>
          <p>
            Paste the copied link within the following HTML tag: <br />
            {`<img src="Your_copied_link_here" height="100%" width="100%" />`}
          </p>
        </li>
        <li className="font-['Geist'] pl-[16px] mt-[24px] relative text-base leading-[20px]">
          <strong>Integration into Your Readme/ Website</strong>
          <p>
            Integrate the provided {'<img>'} tag into your website's codebase or include it within your GitHub readme for seamless integration.
          </p>
        </li>
      </ol>
    </div>
  </div>
);
