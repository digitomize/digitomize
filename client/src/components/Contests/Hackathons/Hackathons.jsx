import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Card from "./Card";
import "../../css/Contests.css";

function Hackathons({ hackathons }) {
  const [searchParams] = useSearchParams();
  const queryData = useMemo(() => {
    const host = searchParams.get("host");
    if (host) {
      const selectedHosts = host.split(",");
      return hackathons.filter((hackathon) => selectedHosts.includes(hackathon.host));
    }
    return hackathons;
  }, [hackathons, searchParams]);

  return (
    <>
      <div className="allContests scroll-smooth">
        <div
          className="allContests lg:justify-evenly md:justify-evenly sm:justify-center px-4"
          style={{ display: "flex", flexWrap: "wrap" }}
        >
          {queryData.map((hackathon, index) => (
            <Card key={hackathon.vanity || hackathon._id || index} hackathon={hackathon} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Hackathons;
