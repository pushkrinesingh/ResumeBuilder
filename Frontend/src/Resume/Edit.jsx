import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate, Outlet, useParams } from "react-router-dom";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { inputContext } from "./Main";
import api from "../services/api";

function Edit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    email,
    setEmail,
    name,
    setName,
    role,
    setRole,
    totalExp,
    setTotalExp,
    message,
    setMessage,
    image,
    setImage,
    input,
    setInput,
    workExperience,
    setWorkExperience,
    skillProficiencies,
    setSkillProficiencies,
  } = useContext(inputContext);

  const urlObject = [
    "",
    "my-details",
    "about-me",
    "skills-and-proficiencies",
    "work-experiences",
  ];

  const [counter, setCounter] = useState(1);
  const [nextPage, setNextPage] = useState(urlObject[counter]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNextClick = () => {
    setCounter(counter + 1);
  };

  useEffect(() => {
    if (id) {
      setNextPage(`${urlObject[counter]}/${id}`);
    } else {
      setNextPage(urlObject[counter]);
    }
  }, [counter, id]);

  const dataSave = {
    details: {
      email,
      image,
      name,
      role,
      totalExp,
    },
    AboutMe: {
      message,
      pointers: input,
    },
    SkillsProficiencies: skillProficiencies,
    workExperience,
  };

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const response = await api.get(`/getById/${id}`);
        const { resumeData } = response.data;
        const { details, AboutMe, SkillsProficiencies, workExperience } =
          resumeData;

        setName(details.name);
        setEmail(details.email);
        setRole(details.role);
        setTotalExp(details.totalExp);
        setMessage(AboutMe.message);
        setInput(AboutMe.pointers || []);
        setSkillProficiencies(SkillsProficiencies || []);
        setWorkExperience(workExperience || []);
      } catch (error) {
        console.error("Error fetching resume data:", error);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    const jsonDataSave = JSON.stringify(dataSave);
    formData.append("dataSave", jsonDataSave);

    if (dataSave.details.image) {
      formData.append("image", dataSave.details.image);
    }

    try {
      const response = id
        ? await api.put(`/update/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          })
        : await api.post("/send", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

      setIsSubmitted(true);
      setIsLoading(false);
      setTimeout(() => navigate("/create"), 2000);
    } catch (error) {
      console.error("Error submitting:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="resumeSection pb-8 md:pb-0 w-full md:w-1/2 sm:px-[2rem] px-[.5rem] min-h-[15rem] bg-slate-200 md:bg-transparent border-y-2 border-slate-700 md:border-none">
      <form
        method="POST"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        <div className="form-group flex md:justify-end justify-center gap-4 items-center py-[2rem]">
          <Link
            className="next bg-slate-600 text-white font-medium rounded px-4 py-2 hover:bg-slate-900"
            to={nextPage}
            onClick={handleNextClick}
          >
            Next <ArrowRightAltIcon />
          </Link>
          <button
            type="submit"
            className="bg-slate-600 hover:bg-slate-900 text-white font-bold px-6 py-[9px] rounded"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Submit"}
          </button>
        </div>
      </form>
      {isSubmitted && (
        <p className="text-green-500 font-bold text-xl">
          Submitted successfully!
        </p>
      )}
      <Outlet />
    </div>
  );
}

export default Edit;
