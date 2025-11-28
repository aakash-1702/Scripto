import React from "react";
import { assets } from "../assets/assets.js";

const Footer = () => {
  return (
    <div className="px-6 md:px lg:px-24 xl:px-24 xl:px-32 bg-purple-500/2">
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
            <div>
                <img src={assets.logo} alt="logo" className="w-32 sm:w-44"/>
                <p className="max-w-[410px] mt-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, at?</p>
            </div>
            <div>
                                
            </div>
      </div>
      <p className="py-4 text-center text-sm md:text-base text-gray-500">
        Copyright 2025 @Scriptora - All Rights Reserved
      </p>
    </div>
  );
};

export default Footer;
