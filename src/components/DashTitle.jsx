import { FaceSlightlySmiling } from "lucide-react";
import React from "react";

const DashTitle = ({ title, full, white }) => {
  if (white) {
    return (
      <div className="flex justify-center items-center gap-3">
        <FaceSlightlySmiling className="text-white" size={40} />
        <h1 className="text-xl font-semibold text-white">
          {title} <sup className="text-xs align-super">2</sup>
        </h1>
      </div>
    );
  }
  if (full) {
    return <h2 className="text-3xl m-4 text-gray-600">{title}</h2>;
  }
  return <h1 className="text-2xl">{title}</h1>;
};

export default DashTitle;
