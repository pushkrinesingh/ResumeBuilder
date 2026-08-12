import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { inputContext } from "./Main";
import api from "../services/api";
import "./LoginPhe.css";
import "./css/registration.css";

function Registration() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(inputContext);
  const [registrationMessage, setRegistrationMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(key, value) {
    setUser((prevUser) => ({ ...prevUser, [key]: value }));
  }

  async function handleSubmitRegister(e) {
    e.preventDefault();

    if (user.password !== user.confirmPassword) {
      setErrorMessage("Password and confirm password do not match");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/register", {
        name: user.name,
        email: user.email,
        password: user.password,
      });

      setRegistrationMessage("Registration successful");
      setErrorMessage("");
      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Registration failed");
      setRegistrationMessage("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-img-registration flex items-center justify-center w-full h-screen">
      <div
        className="xs:h-[74%] h-[80%] w-[100%] xs:w-[80%] md:w-[80%] md:h-[80%] sm:w-[65%] sm:h-[75%] lg:w-[70%] xl:w-[60%] bg-white rounded xs:rounded-xl 
     flex flex-col md:flex-row text-center overflow-hidden"
      >
        <div className="w-full h-full border-r-2 flex justify-center items-center border-slate-700 bg-gradient-to-b from-amber-100 to-green-100">
          <div className="xs:h-[70%] flex flex-col gap-[1.55rem]">
            <h1 className="registration font-bold text-black sm:text-2xl text-xl">
              USER REGISTRATION
            </h1>

            <form
              onSubmit={handleSubmitRegister}
              className="flex flex-col items-center xs:items-start gap-[2rem]"
            >
              <input
                type="text"
                placeholder="Name"
                value={user.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="outline-none w-[13rem] xs:w-[15rem] sm:w-[20rem] md:w-[16rem] lg:w-[20rem] px-2 py-2 flex items-center rounded custom-shadow"
              />
              <input
                type="email"
                placeholder="Email"
                value={user.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="outline-none w-[13rem] xs:w-[15rem] sm:w-[20rem] md:w-[16rem] lg:w-[20rem] px-2 py-2 flex items-center rounded custom-shadow"
              />
              {errorMessage && (
                <p className="font-medium text-xl text-red-500">
                  {errorMessage}
                </p>
              )}
              <input
                type="password"
                value={user.password}
                onChange={(e) => handleChange("password", e.target.value)}
                placeholder="Create Password"
                className="outline-none w-[13rem] xs:w-[15rem] sm:w-[20rem] md:w-[16rem] lg:w-[20rem] px-2 py-2 flex items-center rounded custom-shadow"
              />
              <input
                type="password"
                value={user.confirmPassword}
                onChange={(e) =>
                  handleChange("confirmPassword", e.target.value)
                }
                placeholder="Confirm Password"
                className="outline-none w-[13rem] xs:w-[15rem] sm:w-[20rem] md:w-[16rem] lg:w-[20rem] px-2 py-2 flex items-center rounded custom-shadow"
              />

              <button
                type="submit"
                disabled={loading}
                className="text-black bg-gradient-to-r from-emerald-700 to-slate-400 w-[13rem] xs:w-[15rem] sm:w-[20rem] md:w-[16rem] lg:w-[20rem] py-[8px] rounded font-medium custom-shadow transition-colors duration-600 ease-in-out hover:from-orange-500 hover:to-orange-500 hover:text-white"
              >
                {loading ? "Registering..." : "Register"}
              </button>
            </form>
            {registrationMessage && (
              <p className="text-green-800 font-medium text-xl">
                {registrationMessage}
              </p>
            )}
          </div>
        </div>
        <div className="registration-image w-full h-full md:flex flex-col items-center justify-center gap-y-[1.5rem] bg-gradient-to-b from-yellow-100 to-red-100">
          <img
            src="./registration-img.png"
            className="h-[100%] w-[100%] object-cover"
            alt="Registration"
          />
        </div>
      </div>
    </div>
  );
}

export default Registration;
