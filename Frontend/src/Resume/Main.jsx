import React, { createContext, useState } from "react";
import Resume from "./Resume";
import Create from "./Create";
import Builder from "./Builder";
import NewResume from "./NewResume";
import Edit from "./Edit";
import SelectSection from "./SelectSection";
import MyDetails from "./MyDetails";
import AboutMe from "./AboutMe";
import SkillsProficiencies from "./SkillsProficiencies";
import WorkExperiences from "./WorkExperiences";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./resume.css";
import LoginPage from "./LoginPage";
import Registration from "./Registration";

export const inputContext = createContext();

function Main() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [totalExp, setTotalExp] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState("");
  const [input, setInput] = useState([""]);
  const [skillProficiencies, setSkillProficiencies] = useState([["", ""]]);
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [workExperience, setWorkExperience] = useState([
    {
      clientDescription: "",
      country: "",
      projectName: "",
      roleWork: "",
      startDate: "",
      endDate: "",
      businessSolution: "",
      technologyStack: [""],
      projectResponsibility: [""],
    },
  ]);

  const router = createBrowserRouter([
    {
      path: "/register",
      element: <Registration />,
    },
    {
      path: "/",
      element: <LoginPage />,
    },
    {
      path: "/create",
      element: (
        <>
          <Resume />
          <Create />
        </>
      ),
    },
    {
      path: "/new-resume",
      element: <NewResume />,
      children: [
        { path: "", element: <SelectSection /> },
        { path: "my-details/:id", element: <MyDetails /> },
        { path: "my-details", element: <MyDetails /> },
        { path: "about-me", element: <AboutMe /> },
        { path: "about-me/:id", element: <AboutMe /> },
        { path: "skills-and-proficiencies", element: <SkillsProficiencies /> },
        {
          path: "skills-and-proficiencies/:id",
          element: <SkillsProficiencies />,
        },
        { path: "work-experiences", element: <WorkExperiences /> },
        { path: "work-experiences/:id", element: <WorkExperiences /> },
      ],
    },
  ]);

  return (
    <inputContext.Provider
      value={{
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
        user,
        setUser,
      }}
    >
      <RouterProvider router={router} />
    </inputContext.Provider>
  );
}

export default Main;
