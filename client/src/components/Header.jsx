import React from "react";
import { assets } from "../assets/assets"; // ensure correct path
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  return (
    <div className="mx-8 sm:mx-16 xl:mx-24 relative">
      <div className=" text-center mt-20 mb-8">
        <div
          onClick={() => {
            navigate("/writeBlog");
          }}
          className="inline-flex f-center justify-center gap-4 px-6 py-1.5 mb-4 border border-gray-600/80 bg-purple-500 rounded-full text-sm text-whilte cursor-pointer hover:bg-gray-600 transition"
        >
          <p className="font-[Lora] text-white">New : AI Features Integrated</p>
          <img src={assets.star_icon} alt="star" className="w-2.5" />
        </div>

        <h1 className="font-[Lora] max-w-4xl mx-auto text-balance text-4xl sm:text-4xl font-semibold leading-tight tracking-tight text-gray-600">
          From <span className="text-purple-500">Big O to Billion Users</span> -
          Mastering Complexity, Design, and Tomorrow's Tech
        </h1>

        <p className=" font-[Lora] my-6 sm:my-8 max-w-2xl m-auto max-sm:text-xs">
          Unlock the secrets to technical mastery. We bridge the gap between
          abstract concepts like Big O notation and the real-world challenge of
          designing systems that handle massive user traffic. Your definitive
          guide to excelling in Problem Solving, backend architecture, and staying
          ahead of the tech curve.
        </p>

        <form className="flex justify-between max-w-lg max-sm:scale-75 mx-auto border border-gray-300 bg-white rounded overflow-hidden">
          <input type="text" placeholder="Search for the docs"  required className="w-full pl-4 "/>
          <button type="submit" className="text-white bg-purple-600 rounded cursor-pointer hover:bg-gray-600 px-8 py-2 m-1.5 transition-all">Search</button>
        </form>
      </div>

      {/* background center and lower */}
      <img
        src={assets.gradientBackground}
        alt="background"
        className="absolute top-[120px] left-1/2 -translate-x-1/2 -z-10 opacity-50"
      />
    </div>
  );
};

export default Header;
