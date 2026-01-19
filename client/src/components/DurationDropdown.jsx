import * as React from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";

export default function DurationDropdown({ setRange, maxValue }) {
  const numericMax = maxValue ? Number(maxValue) : 0;
  
  const [totalMins, setTotalMins] = React.useState(numericMax);

  React.useEffect(() => {
    if (maxValue !== undefined) {
      const val = Number(maxValue);
      const snappedVal = Math.round(val / 15) * 15;
      setTotalMins(snappedVal);
    }
  }, [maxValue]);

  React.useEffect(() => {
    setRange([0, totalMins]);
  }, [totalMins]);

  const days = Math.floor(totalMins / 1440);
  const hours = Math.floor((totalMins % 1440) / 60);
  const minutes = totalMins % 60;

  const updateTime = (d, h, m) => {
    const newTotal = Number(d) * 1440 + Number(h) * 60 + Number(m);
    setTotalMins(newTotal);
  };

  const selectStyle = {
    color: "black",
    backgroundColor: "white",
    ".MuiOutlinedInput-notchedOutline": { borderColor: "#ccc" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#3b82f6" },
    "& .MuiSvgIcon-root": { color: "black" },
  };

  return (
    <div className="flex flex-col lg:flex-row items-center gap-4 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <h2 className="text-black font-medium">Duration:</h2>
      
      <div className="flex gap-2">
        <FormControl size="small" sx={{ width: 85 }}>
          <InputLabel sx={{ color: "#666" }}>Days</InputLabel>
          <Select
            value={days}
            label="Days"
            onChange={(e) => updateTime(e.target.value, hours, minutes)}
            sx={selectStyle}
            MenuProps={{ PaperProps: { sx: { bgcolor: "white", maxHeight: 250 } } }}
          >
            {[...Array(32).keys()].map((d) => (
              <MenuItem key={d} value={d} sx={{ color: "black" }}>{d}d</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ width: 85 }}>
          <InputLabel sx={{ color: "#666" }}>Hrs</InputLabel>
          <Select
            value={hours}
            label="Hrs"
            onChange={(e) => updateTime(days, e.target.value, minutes)}
            sx={selectStyle}
            MenuProps={{ PaperProps: { sx: { bgcolor: "white", maxHeight: 250 } } }}
          >
            {[...Array(24).keys()].map((h) => (
              <MenuItem key={h} value={h} sx={{ color: "black" }}>{h}h</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ width: 85 }}>
          <InputLabel sx={{ color: "#666" }}>Mins</InputLabel>
          <Select
            value={minutes}
            label="Mins"
            onChange={(e) => updateTime(days, hours, e.target.value)}
            sx={selectStyle}
            MenuProps={{ PaperProps: { sx: { bgcolor: "white" } } }}
          >
            {[0, 15, 30, 45].map((m) => (
              <MenuItem key={m} value={m} sx={{ color: "black" }}>{m}m</MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
    </div>
  );
}