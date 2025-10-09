import React, { useEffect, useRef, useState } from "react";
import { useLoaderData, Form, useOutletContext } from "react-router-dom";
import Chip from "@mui/material/Chip";
import { FaLinkedin, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { ToastContainer, toast } from "react-toastify";
import TagFacesIcon from "@mui/icons-material/TagFaces";
import { submitUserFormData } from "../../../api";

const socialFields = [
  { icon: <FaInstagram size={40} />, name: "instagram", placeholder: "Instagram URL" },
  { icon: <FaLinkedin size={40} />, name: "linkedin", placeholder: "LinkedIn URL" },
  { icon: <FaXTwitter size={40} />, name: "twitter", placeholder: "Twitter URL" }
];

function UserDashboardCareer() {
  const { personal_data, social } = useLoaderData();
  const { setIsLoading } = useOutletContext(); // Global loader

  const [newSkill, setNewSkill] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [skillData, setSkillData] = useState(
    personal_data.skills.map((skill, index) => ({
      key: index,
      label: skill,
    }))
  );

  const [formData, setFormData] = useState({
    resume: personal_data.resume || "",
    skills: skillData.map((data) => data.label) || [],
    social: {
      linkedin: social?.linkedin || "",
      twitter: social?.twitter || "",
      instagram: social?.instagram || "",
    },
  });

  const btnRef = useRef();

  useEffect(() => {
    // Update formData skills whenever skillData changes
    setFormData((prev) => ({
      ...prev,
      skills: skillData.map((data) => data.label) || [],
    }));

    // Disable add button if more than 5 skills
    if (skillData.length > 5) {
      toast.error("You cannot add more than 5 skills", {
        position: "top-left",
        autoClose: 1500,
        theme: "colored",
      });
      skillData.pop();
      btnRef.current.disabled = true;
    } else {
      btnRef.current.disabled = false;
    }
  }, [skillData]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (newSkill.trim() !== "") {
      if (newSkill.length > 25) {
        toast.error("Length exceeding 25 characters");
        return;
      }
      setSkillData((prevSkills) => [
        ...prevSkills,
        {
          key: prevSkills.length ? prevSkills[prevSkills.length - 1].key + 1 : 0,
          label: newSkill,
        },
      ]);
      setNewSkill("");
    }
  };

  const handleDelete = (chipToDelete) => () => {
    setSkillData((chips) => chips.filter((chip) => chip.key !== chipToDelete.key));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      social: {
        ...prev.social,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsDisabled(true);
    setIsLoading(true); // Show global loader

    try {
      await submitUserFormData(formData);
      toast.success("Updated successfully!", { position: "top-left", autoClose: 1500, theme: "colored" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating data", { position: "top-left", autoClose: 1500, theme: "colored" });
      console.error(err);
    } finally {
      setIsDisabled(false);
      setIsLoading(false); // Hide global loader
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="border border-solid border-jet bg-cardsColor rounded-md p-[40px] w-9/12 font-['Geist']">
        {/* Skills Section */}
        <h2 className="font-bold text-white text-4xl max-sm:text-2xl sm:mb-[30px] mb-[20px]">Skills</h2>
        <div className="flex items-center gap-3">
          <input
            type="text"
            name="skills"
            placeholder="Add a skill"
            className="input-sm input input-bordered max-sm:text-sm w-full max-w-lg"
            value={newSkill}
            maxLength={25}
            onChange={(e) => setNewSkill(e.target.value)}
          />
          <Form onSubmit={handleAdd}>
            <button ref={btnRef} type="submit" className="btn btn-sm btn-outline">Add</button>
          </Form>
        </div>
        <div className="skillchips w-full max-sm:text-sm max-w-3xl h-12 mt-2">
          {skillData.length > 0 ? (
            skillData.map((data) => (
              <div key={data.key} className="max-sm:text-sm my-2 inline-block">
                <Chip
                  variant="outlined"
                  color="primary"
                  icon={data.label === "React" ? <TagFacesIcon /> : null}
                  label={data.label}
                  onDelete={handleDelete(data)}
                />
              </div>
            ))
          ) : (
            <p className="font-semibold mt-1 max-sm:text-sm text-red-600">No skills added.</p>
          )}
        </div>

        {/* Social Section */}
        <h2 className="font-bold text-white text-4xl max-sm:text-2xl sm:mb-[30px] my-4">Social</h2>
        <div className="flex flex-col gap-4 pb-8">
          {socialFields.map((field, index) => (
            <div key={index} className="flex sm:gap-4 gap-3 items-center">
              {field.icon}
              <input
                type="text"
                name={field.name}
                value={formData.social[field.name]}
                placeholder={field.placeholder}
                onChange={handleSocialChange}
                className="input-sm input input-bordered max-sm:text-sm w-9/12"
              />
            </div>
          ))}
        </div>

        {/* Update Button */}
        <div className="flex w-full max-sm:justify-center md:justify-end md:pe-12 max-sm:text-sm">
          <button
            disabled={isDisabled}
            onClick={handleSubmit}
            style={{ color: "black", fontWeight: "bold", fontSize: "20px", marginTop: "17px", boxShadow: "8px 8px #2E8D46" }}
            className={`${isDisabled ? "cursor-not-allowed opacity-60" : "btn btn-outline"}`}
          >
            {isDisabled ? "Updating..." : "Update"}
          </button>
        </div>
      </div>
    </>
  );
}

export default UserDashboardCareer;
