import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import formbricks from "@formbricks/js/website";
import comingSoonSvg from "@assets/comming_soon.svg";
import {
  Chip,
  Box,
  FormControl,
  InputLabel,
  OutlinedInput,
  Select,
  MenuItem,
  ListItemText,
  ListItemIcon,
  Skeleton,
} from "@mui/material";
import { devfolio, devpost, unstop } from "../../AllAssets";


const handleClick = () => {
  formbricks.track("test-01");
};
if (typeof window !== "undefined") {
  formbricks.init({
    environmentId: import.meta.env.VITE_REACT_APP_FORMBRICKS_ENV_ID,
    apiHost: "https://app.formbricks.com",
  });
}
import { MetaData } from "../../CustomComponents";

import Hackathons from "./Hackathons";
import { Element } from "react-scroll";
const backendUrl = import.meta.env.VITE_REACT_APP_BACKEND_URL;

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: "none",
      width: 250,
      backgroundColor: "#252525",
      color: "white",
      borderTopLeftRadius: "1px",
      borderTopRightRadius: "1px",
      borderBottomLeftRadius: "10px",
      borderBottomRightRadius: "10px",
    },
  },
};

const platformsIcon = [devfolio, devpost, unstop];
const platforms = ["devfolio", "devpost", "unstop"];

function HackathonsFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hackathonsData, setHackathonsData] = useState([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState(() => {
    const host = searchParams.get("host");
    return host ? host.split(",") : [];
  });
  const [open, setOpen] = useState(false);

  const handleDelete = (value) => {
    let newSelectedParams = selectedPlatforms.filter(
      (platform) => platform != value,
    );
    setSelectedPlatforms(newSelectedParams);
  };
  const handleChange = (e) => {
    setSelectedPlatforms(e.target.value);
    setOpen(!open);
  };

  useEffect(() => {
    const host = selectedPlatforms.join(",");
    if (host) {
      setSearchParams({ host });
    } else {
      setSearchParams({});
    }
  }, [selectedPlatforms, setSearchParams]);
  useEffect(() => {
    // Fetch data from the backend API
    const url = `${backendUrl}/hackathons`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setHackathonsData(data.results);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <>
      <MetaData path="hackathons" />
      <div className="phone:mt-8 flex lg:flex-row max-lg:flex-col justify-between mx-auto lg:bg-cardsColor py-3 px-2 w-[90%] rounded-xl items-center">
        <div
          className={"filter-div w-fit self-center bg-cardsColor relative rounded-xl"}
        >
          <FormControl
            variant="filled"
            sx={{ m: 1, minWidth: 300 }}
            className={"filter bg-filter rounded-lg platform-container max-sm:justify-center"}
          >
            <InputLabel
              variant="filled"
              id="platform-select-label"
              shrink={selectedPlatforms.length == 0 ? false : true}
            >
              {selectedPlatforms.length == 0 ? "Platform" : ""}
            </InputLabel>
            <Select
              labelId="platform-select-label"
              id="platform-select"
              open={open}
              multiple
              value={selectedPlatforms}
              onClick={!open ? () => setOpen(true) : () => setOpen(false)}
              onChange={handleChange}
              input={<OutlinedInput id="select-multiple-chip" label="" />}
              renderValue={(selected) => (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {selected?.map((value) => (
                    <Chip
                      key={value}
                      label={
                        <span style={{ display: "flex", alignItems: "center" }}>
                          <img
                            src={platformsIcon[platforms.indexOf(value)]}
                            alt={value}
                            style={{
                              width: "20px",
                              height: "20px",
                              marginRight: "5%",
                            }}
                          />
                          {value}
                        </span>
                      }
                      onDelete={() => handleDelete(value)}
                    />
                  ))}
                </Box>
              )}
              MenuProps={MenuProps}
            >
              {platforms.map((platform, idx) => (
                <MenuItem key={platform} value={platform}>
                  <ListItemIcon>
                    <img
                      src={platformsIcon[idx]}
                      alt="a"
                      style={{
                        width: "20px",
                        height: "20px",
                        marginRight: "5%",
                      }}
                    />
                  </ListItemIcon>
                  <ListItemText primary={platform} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
      </div>
      <Element name="hackathons" className="container mx-auto contests-container z-[1]">
        {hackathonsData.length ? (
          <>
            <p className="mx-auto text-center mt-4 text-xl">
              Want hackathons from more platforms?{" "} Join our <a href="https://digitomize.com/discord" target="_blank" rel="noopener noreferrer" className="text-digitomize-bg">Discord</a> or <button className="text-digitomize-bg" onClick={handleClick}>
                click here
              </button> and let us know!
            </p>
            <p className="mx-auto text-center mt-4 text-sm underline"><i>Sorted on basis of Application close time</i></p>

            {hackathonsData.length == 0 ? (
              <>
                <div className="flex flex-col items-center justify-center mt-6 mb-16">
                  <img src={comingSoonSvg} alt="not-found" className="mb-4 mx-auto w-80 md:w-60 lg:w-80" />
                  <h2 className="lg:text-3xl md:text-2xl text-xl text-center mx-auto">No Hackathons Found</h2>
                </div>
              </>
            ) : (
              <>
                <Hackathons hackathons={hackathonsData} />
              </>
            )}

          </>
        ) : (
          <div className="m-auto flex sm:flex-row flex-col items-center w-4/5 my-12 ">
            <Skeleton
              variant="text"
              sx={{ fontSize: "3rem", bgcolor: "grey.600", minHeight: "250px" }}
              className="mx-4 sm:w-80 w-full"
            />
            <Skeleton
              variant="text"
              sx={{ fontSize: "3rem", bgcolor: "grey.600", minHeight: "250px" }}
              className="mx-4 sm:w-80 w-full"
            />
            <Skeleton
              variant="text"
              sx={{ fontSize: "3rem", bgcolor: "grey.600", minHeight: "250px" }}
              className="mx-4 sm:w-80 w-full"
            />
          </div>
        )}
      </Element>
    </>
  );
}

export default HackathonsFilter;