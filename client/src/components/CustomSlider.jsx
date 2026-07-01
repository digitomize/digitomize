import * as React from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";

function valuetext(value) {
  return `${value}`;
}

export default function CustomSlider({ setRange, maxValue }) {
  const [value, setValue] = React.useState([0, maxValue]);
  const [minInput, setMinInput] = React.useState("0");
  const [maxInput, setMaxInput] = React.useState(String(maxValue));

  React.useEffect(() => {
    setValue([0, maxValue]);
    setMinInput("0");
    setMaxInput(String(maxValue));
    setRange([0, maxValue]);
  }, [maxValue]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setMinInput(String(newValue[0]));
    setMaxInput(String(newValue[1]));
    setRange(newValue);
  };

  const handleMinInputChange = (e) => {
    setMinInput(e.target.value);
    const val = Number(e.target.value);
    if (!isNaN(val) && val >= 0 && val <= value[1]) {
      const newValue = [val, value[1]];
      setValue(newValue);
      setRange(newValue);
    }
  };

  const handleMinInputBlur = () => {
    let val = Math.max(0, Math.min(Number(minInput) || 0, value[1]));
    setMinInput(String(val));
    setValue([val, value[1]]);
    setRange([val, value[1]]);
  };

  const handleMaxInputChange = (e) => {
    setMaxInput(e.target.value);
    const val = Number(e.target.value);
    if (!isNaN(val) && val >= value[0] && val <= maxValue) {
      const newValue = [value[0], val];
      setValue(newValue);
      setRange(newValue);
    }
  };

  const handleMaxInputBlur = () => {
    let val = Math.max(value[0], Math.min(Number(maxInput) || maxValue, maxValue));
    setMaxInput(String(val));
    setValue([value[0], val]);
    setRange([value[0], val]);
  };

  return (
    maxValue > 0 && (
      <div className="flex max-lg:flex-col lg:flex-row justify-center items-center lg:mr-5">
        <h2 className="text-1xl mr-4 mb-2 mt-5 md:mt-0 text-white font-medium">Duration (min):</h2>
        <Box
          className="px-6 py-4 rounded-lg flex flex-col justify-center items-center bg-filter"
          sx={{ width: 320 }}
        >
          <Slider
            max={maxValue}
            step={15}
            getAriaLabel={() => "Duration range"}
            value={value}
            onChange={handleChange}
            valueLabelDisplay="auto"
            getAriaValueText={valuetext}
            sx={{
              color: "#1584FF",
              "& .MuiSlider-thumb": {
                width: 16,
                height: 16,
              },
            }}
          />
          <div className="flex justify-between items-center w-full mt-2 gap-4">
            <div className="flex items-center gap-1.5 w-1/2">
              <span className="text-xs text-gray-700 font-medium">Min:</span>
              <input
                type="number"
                value={minInput}
                onChange={handleMinInputChange}
                onBlur={handleMinInputBlur}
                className="w-full px-2 py-1 text-sm bg-white border border-gray-300 rounded text-black focus:outline-none focus:border-[#1584FF]"
                min={0}
                max={value[1]}
              />
            </div>
            <div className="flex items-center gap-1.5 w-1/2">
              <span className="text-xs text-gray-700 font-medium">Max:</span>
              <input
                type="number"
                value={maxInput}
                onChange={handleMaxInputChange}
                onBlur={handleMaxInputBlur}
                className="w-full px-2 py-1 text-sm bg-white border border-gray-300 rounded text-black focus:outline-none focus:border-[#1584FF]"
                min={value[0]}
                max={maxValue}
              />
            </div>
          </div>
        </Box>
      </div>
    )
  );
}
