import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IoCreateSharp } from "react-icons/io5";
import {
  Skeleton,
  Tooltip,
  Avatar,
  Switch,
  CallIcon,
  LinkedInIcon,
  InstagramIcon,
  GitHubIcon,
} from "../MuiIcons";

import {
  geeksforgeeks,
  leetcode,
  codingninjas,
  codechef,
  codeforces,
  atcoder,
} from "../AllAssets";

const gradientStyles = {
  background:
    "radial-gradient(circle farthest-corner at 35% 90%, #fec564, transparent 50%), radial-gradient(circle farthest-corner at 0 140%, #fec564, transparent 50%), radial-gradient(ellipse farthest-corner at 0 -25%, #5258cf, transparent 50%), radial-gradient(ellipse farthest-corner at 20% -50%, #5258cf, transparent 50%), radial-gradient(ellipse farthest-corner at 100% 0, #893dc2, transparent 50%), radial-gradient(ellipse farthest-corner at 60% -20%, #893dc2, transparent 50%), radial-gradient(ellipse farthest-corner at 100% 100%, #d9317a, transparent), linear-gradient(#6559ca, #bc318f 30%, #e33f5f 50%, #f77638 70%, #fec66d 100%);",
  color: "black",
};

const platformsIcon = [
  leetcode,
  codingninjas,
  geeksforgeeks,
  codechef,
  codeforces,
  atcoder,
];
const platforms = [
  "leetcode",
  "codingninjas",
  "geeksforgeeks",
  "codechef",
  "codeforces",
  "atcoder",
];

// Field row with label + toggle + input grouped cleanly
function FieldRow({ label, showToggle, checked, onToggle, children, hint }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-mono tracking-widest uppercase text-white/40 select-none">
          {label}
        </label>
        {showToggle && (
          <Tooltip
            title={checked ? "Visible on portfolio" : "Hidden on portfolio"}
            arrow
            placement="top"
          >
            <div className="flex items-center gap-1.5">
              <span className={`text-[10px] font-mono transition-colors ${checked ? "text-emerald-400" : "text-white/20"}`}>
                {checked ? "visible" : "hidden"}
              </span>
              <Switch
                size="small"
                inputProps={{ "aria-label": "controlled" }}
                checked={checked}
                onChange={onToggle}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": { color: "#34d399" },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "#34d399" },
                }}
              />
            </div>
          </Tooltip>
        )}
      </div>
      {children}
      {hint && (
        <p className="text-[10px] text-white/20 font-mono text-right">{hint}</p>
      )}
    </div>
  );
}

// Stat chip for preview panel
function StatChip({ icon, value, label }) {
  return (
    <div className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 min-w-[56px]">
      <span className="text-sm font-bold text-white">{value}</span>
      <span className="text-[9px] text-white/30 uppercase tracking-wider font-mono">{label}</span>
    </div>
  );
}

export default function SectionTwo() {
  const [formData, setFormData] = useState({
    name: "pranshu",
    phoneNumber: {
      data: "1234567890",
      showOnWebsite: true,
    },
    bio: {
      data: "heyy im pranshu",
      showOnWebsite: true,
    },
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === "name" && value.length > 12) return;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleInputChangeObjData = (event) => {
    const { name, value } = event.target;
    if (name === "phoneNumber" && value.length > 10) return;
    setFormData((prevData) => ({
      ...prevData,
      [name]: { ...prevData[name], data: value },
    }));
  };

  const updateShowOnWebsite = (field) => (value) => {
    value = value.target.checked;
    setFormData((prevData) => ({
      ...prevData,
      [field]: { ...prevData[field], showOnWebsite: value },
    }));
  };

  const clearDefaultText = (event, fieldName) => {
    const fieldValue = formData[fieldName].data;
    if (event.target.value === fieldValue) {
      setFormData((prevData) => ({
        ...prevData,
        [fieldName]: { ...prevData[fieldName], data: "" },
      }));
    }
  };

  const nameLength = typeof formData.name === "string" ? formData.name.length : 0;

  return (
    <div className="max-md:mt-2 md:mt-24 flex justify-center p-2 min-h-screen min-xs:flex-col mx-auto w-11/12">
      <div className="h-5/6 dynamicprofile rounded-lg flex-col my-auto py-4 px-4 max-w-7xl lg:w-10/12">

        {/* ── Header ── */}
        <div className="left text-center mb-8">
          <div className="sm:text-center max-sm:text-center">
            <motion.h2
              initial={{ opacity: 0, x: -150 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring", stiffness: 90, delay: 0.5 }}
              className="max-md:text-4xl md:text-6xl font-['Geist'] my-0 text-white font-semibold"
            >
              Build your <span className="bg-digitomize-bg px-2">Dynamic</span>{" "}
              Profile
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -150 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring", stiffness: 90, delay: 0.7 }}
              className="py-2 font-['Geist'] text-description max-md:text-sm md:text-xl"
            >
              Showcase your ratings, GitHub stats, personal info, skills,
              education, and more. Climb the leaderboard while enjoying friendly
              competition with friends in the coding community.
            </motion.p>
          </div>
        </div>

        {/* ── Mobile mockup ── */}
        <div className="lg:hidden mx-auto card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100 p-2">
          <div className="mockup-browser border bg-base-300">
            <div className="mockup-browser-toolbar">
              <div className="input text-custom-blue" style={{ width: "fit-content" }}>
                /u/profile
              </div>
            </div>
            <div className="flex flex-row px-4 py-4 bg-base-200">
              <div className="flex flex-col w-2/4">
                <Avatar
                  src="@assets/hacker.png"
                  className="bg-custom-blue mb-2 self-center"
                  sx={{ padding: "6%", width: 40, height: 40 }}
                />
                <Skeleton variant="text" sx={{ fontSize: "0.8rem", bgcolor: "grey.600" }} />
                <Skeleton variant="text" sx={{ fontSize: "0.8rem", bgcolor: "grey.600" }} />
                <Skeleton variant="text" sx={{ fontSize: "0.8rem", bgcolor: "grey.600" }} />
              </div>
              <div className="flex flex-col w-2/4">
                <Skeleton variant="rounded" sx={{ bgcolor: "grey.600" }} width={"100%"} height={"60%"} className="mx-2" />
                <Skeleton variant="rounded" sx={{ bgcolor: "grey.600" }} width={"100%"} height={"70%"} className="mt-2 mx-2" />
              </div>
            </div>
          </div>
        </div>

        {/* ── Desktop two-panel ── */}
        <div className="max-lg:hidden">
          <div className="flex flex-col md:flex-row gap-4">

            {/* ── LEFT: Editor panel ── */}
            <motion.div
              initial={{ opacity: 0, x: -150 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring", stiffness: 90, delay: 0.8 }}
              className="mx-3 h-fit w-4/6 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)" }}
            >
              {/* Browser chrome bar */}
              <div className="flex flex-row bg-toolbar rounded-t-xl border-b border-white/5">
                <div className="flex gap-2 py-2 px-4 my-2 items-center">
                  <span className="rounded-full p-2 bg-[#C6B1FF] shadow-[0_0_6px_#C6B1FF66]"></span>
                  <span className="rounded-full p-2 bg-[#AE92FF] shadow-[0_0_6px_#AE92FF66]"></span>
                  <span className="rounded-full p-2 bg-[#8D65FF] shadow-[0_0_6px_#8D65FF88]"></span>
                  <span className="ml-2 px-2 py-0.5 text-[10px] bg-white/10 text-white/40 rounded-md border border-white/5 font-mono tracking-tighter">
                    INTERACTIVE PREVIEW
                  </span>
                </div>
                <div className="bg-window text-[#B7B6FF] rounded-full text-sm tracking-wide flex justify-center w-full py-0.5 my-2 items-center">
                  <a className="py-1" href="/u/dashboard">
                    https://digitomize.com/u/preview
                  </a>
                </div>
              </div>

              {/* Form body */}
              <div className="flex-1 justify-start px-6 pt-6 pb-6">
                <div className="flex items-center gap-3 mb-6">
                  <Avatar
                    src="@assets/hacker.png"
                    className="bg-custom-blue ring-2 ring-[#8D65FF]/40"
                    sx={{ padding: "2%", width: 56, height: 56 }}
                  />
                  <div>
                    <p className="text-white font-semibold text-base leading-tight">
                      {formData.name || "Your Name"}
                    </p>
                    <p className="text-white/30 text-xs font-mono">editing profile</p>
                  </div>
                </div>

                <div className="flex flex-col gap-5 w-3/4 max-w-md">

                  {/* Name */}
                  <FieldRow
                    label="Display Name"
                    hint={`${nameLength} / 12`}
                  >
                    <input
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      maxLength={12}
                      className="input input-bordered w-full max-w-xs focus:border-custom-blue outline-none transition-all bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl"
                      onChange={handleInputChange}
                      onFocus={(event) => clearDefaultText(event, "name")}
                      value={formData.name.data || formData.name}
                    />
                  </FieldRow>

                  {/* Phone */}
                  <FieldRow
                    label="Phone Number"
                    showToggle
                    checked={formData.phoneNumber.showOnWebsite}
                    onToggle={updateShowOnWebsite("phoneNumber")}
                    hint={`${formData.phoneNumber.data.length} / 10`}
                  >
                    <input
                      name="phoneNumber"
                      type="Number"
                      placeholder="Your Number"
                      maxLength={10}
                      className="input input-bordered w-full max-w-xs focus:border-custom-blue outline-none transition-all bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl [-moz-appearance:_textfield]"
                      onChange={handleInputChangeObjData}
                      onFocus={(event) => clearDefaultText(event, "phoneNumber")}
                      value={formData.phoneNumber.data}
                    />
                  </FieldRow>

                  {/* Bio */}
                  <FieldRow
                    label="Bio"
                    showToggle
                    checked={formData.bio.showOnWebsite}
                    onToggle={updateShowOnWebsite("bio")}
                  >
                    <textarea
                      name="bio"
                      className="textarea textarea-bordered h-24 max-h-60 w-full max-w-xs bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl focus:border-custom-blue outline-none transition-all resize-none"
                      placeholder="about you"
                      onChange={handleInputChangeObjData}
                      onFocus={(event) => clearDefaultText(event, "bio")}
                      value={formData.bio.data}
                    />
                  </FieldRow>

                </div>
              </div>
            </motion.div>

            {/* ── RIGHT: Preview panel ── */}
            <motion.div
              initial={{ opacity: 0, x: 150 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring", stiffness: 90, delay: 0.8 }}
              className="mx-3 w-2/6 rounded-2xl shadow-2xl relative overflow-hidden border border-white/10"
              style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(16px)" }}
            >
              {/* Top shimmer accent */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#8D65FF]/60 to-transparent"></div>

              {/* Preview label */}
              <div className="flex items-center justify-between px-5 pt-4 pb-2">
                <h2 className="text-xs font-mono tracking-widest uppercase text-white/40">Live Preview</h2>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]"></span>
                  <span className="text-[10px] font-mono text-emerald-400/70">live</span>
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/5 mx-4 mb-4"></div>

              <div className="py-2 text-center flex flex-col justify-center items-center px-4 gap-2">
                {/* Avatar */}
                <div className="relative">
                  <Avatar
                    draggable="false"
                    src="@assets/hacker.png"
                    className="bg-custom-blue select-none ring-2 ring-[#8D65FF]/30"
                    sx={{ padding: "2%", width: 64, height: 64 }}
                  />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#111] shadow-[0_0_6px_#34d399]"></span>
                </div>

                {/* Name */}
                <p className="text-3xl font-bold text-white leading-tight mt-1">
                  {formData.name || "name"}
                </p>

                {/* Phone */}
                {formData.phoneNumber.showOnWebsite && formData.phoneNumber.data && (
                  <p className="text-white/50 text-sm flex items-center gap-1.5">
                    <CallIcon fontSize="small" sx={{ fontSize: 14 }} />
                    {formData.phoneNumber.data}
                  </p>
                )}

                {/* Bio */}
                {formData.bio.showOnWebsite && formData.bio.data && (
                  <p className="text-white/60 text-sm max-w-[180px] leading-snug">
                    {formData.bio.data}
                  </p>
                )}

                {/* Socials */}
                <div className="flex items-center gap-3 mt-1">
                  <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                    <LinkedInIcon sx={{ color: "#0077b5", fontSize: 18 }} />
                  </div>
                  <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                    <InstagramIcon sx={{ ...gradientStyles, fontSize: 18 }} />
                  </div>
                  <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                    <GitHubIcon sx={{ color: "#fff", fontSize: 18 }} />
                  </div>
                </div>

                {/* Ratings section */}
                <div className="w-full mt-2">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-custom-blue">ratings</span>
                    <div className="h-px flex-1 bg-white/10"></div>
                  </div>
                  <div className="flex flex-col gap-2 px-2">
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4">
                          <img src={platformsIcon[4]} draggable={false} className="w-full h-full object-contain" />
                        </div>
                        <span className="text-xs text-white/70 font-mono">Codeforces</span>
                      </div>
                      <span className="text-xs text-cyan-400 font-mono font-semibold">15XX · specialist</span>
                    </div>
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5">
                          <img src={platformsIcon[3]} draggable={false} className="w-full h-full object-contain" />
                        </div>
                        <span className="text-xs text-white/70 font-mono">CodeChef</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-white/60 font-mono">16XX</span>
                        <span className="flex gap-0.5 ml-1">
                          {[...Array(3)].map((_, i) => (
                            <span key={i} className="bg-green-600 text-white text-[9px] px-0.5 rounded-sm">★</span>
                          ))}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* GitHub section */}
                <div className="w-full mt-2">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-custom-blue">github</span>
                    <div className="h-px flex-1 bg-white/10"></div>
                  </div>
                  <div className="flex justify-center gap-2 px-2">
                    <StatChip value="70" label="PRs" />
                    <StatChip value="15" label="Issues" />
                    <StatChip value="100" label="Commits" />
                  </div>
                </div>

                {/* Projects section */}
                <div className="w-full mt-2 mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-custom-blue">projects</span>
                    <div className="h-px flex-1 bg-white/10"></div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 px-2">
                    {[...Array(3)].map((_, i) => (
                      <Skeleton
                        key={i}
                        variant="rounded"
                        sx={{ bgcolor: "rgba(255,255,255,0.07)", borderRadius: "10px" }}
                        width={80}
                        height={40}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring", stiffness: 90, delay: 0 }}
          className="flex flex-col items-center gap-4 mt-12"
        >
          <a
            href="/signup"
            className="btn px-10 py-4 bg-button-primary border-none hover:bg-button-primary-hover text-lg text-white font-bold duration-200 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            <div className="flex justify-center items-center gap-2">
              Start Building Your Real Profile
              <IoCreateSharp />
            </div>
          </a>
          <p className="text-gray-500 text-xs font-['Geist'] opacity-70 flex items-center gap-1 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            Join hundreds of developers tracking their milestones today
          </p>
          <p className="text-white/20 text-[10px] uppercase tracking-widest font-mono">
            * Data in this demo is not saved automatically
          </p>
        </motion.div>

      </div>
    </div>
  );
}