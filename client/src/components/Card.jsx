import React from "react";
import { useNavigate } from "react-router-dom";

const Card = ({ blog }) => {
  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();
  return (
    <div
      onClick={() => {
        navigate(`/blog/${_id}`);
      }}
      className="w-full rounded-lg overflow-hidden shadow hover:scale-102 hover:shadow-purple-500/25 duration-300 cursor-pointer"
    >
      <img src={image} alt="" className="aspect-video" />
      <span className="ml-5 mt-4 px-3 py-1 inline-block bg-purple-500/20 rounded-full text-purple-400 text-xs">
        {category}
      </span>
      <div className="p-5">
        <h5 className="b-2 font-medim text-gray-900">{title}</h5>
        <p className="mb-3 text-xs text-gray-600">{description.slice(0, 80)}</p>
      </div>
    </div>
  );
};

export default Card;
