import React from "react";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext.jsx";

const Navbar = () => {
  const navigate = useNavigate(); // used to navigate the user to certain routes or pages on the basis of interactions
  const {theme , toggleTheme} = useTheme();
  return (
    <div className="flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32  ">
      <img
        onClick={() => {
          navigate("/");
        }}
        src={assets.logo}
        alt="logo"
        className="w-32 sm:w-44 "
      />
      <div className="flex items-center gap-6">
        <button className="hover:cursor-pointer" onClick={toggleTheme}>
          <img src={assets.dark_mode} className="w-7" />
        </button>
        <button
          onClick={() => {
            navigate("/admin");
          }}
          className="flex items-center gap-2 rounded-full text-sm cursor-pointer bg-purple-500 text-white px-10 py-2.5  hover:bg-gray-600 transition"
        >
          LogIn
          <img src={assets.arrow} className="w-3" alt="arrow" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
