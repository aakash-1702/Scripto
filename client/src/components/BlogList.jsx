import React from "react";
import { blog_data, blogCategories } from "../assets/assets.js";
import { useState } from "react";
import { motion } from "motion/react";
import Card from "./Card";

const BlogList = () => {
  const [menu, setMenu] = useState("All");
  return (
    <div>
      <div className="flex justify-center gap-4 sm:gap-8 my-10 relative ">
        {blogCategories.map((item) => (
          <div key={item} className="relative">
            <button
              onClick={() => {
                setMenu(item);
              }}
              className={`cursor-pointer px-4 py-1.5 
    rounded-full font-medium text-white

    hover:bg-gray-600   
    transition-all duration-300 
    shadow-sm hover:shadow-md 
    hover:-translate-y-0.5
  ${
    menu == item
      ? "bg-gray-600 text-white shadow-md scale-105"
      : "bg-purple-600 text-white hover:bg-gray-600 hover:-translate-y-0.5 hover:shadow-md"
  }`}
            >
              {item}
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40">
        {blog_data
          .filter((blog) => menu === "All" || blog.category === menu)
          .map((blog) => (
            <Card key={blog._id} blog={blog} />
          ))}
      </div>
    </div>
  );
};

export default BlogList;
