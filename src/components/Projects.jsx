import React from "react";
import { projects } from "@/data/projects";
import { mainColors } from "@/data/mainColors";
const Projects = () => {
  const colors = {
    red: "bg-red-500",
    yellow: "bg-yellow-500",
    blue: "bg-blue-500",
    cyan: "bg-cyan-500",
    green: "bg-green-500",
  };

  return (
    <>
      <div className="flex flex-col gap-5">
        <div className="w-full h-full  rounded-xl bg-white shadow-xl flex flex-col gap-4 p-4  border-2 border-gray-200">
          <div>
            <h3 className="text-[#4e73df] text-[14px] font-semibold">
              Projects
            </h3>
          </div>
          <hr className="text-gray-300 -mx-4" />

          {projects.map((project) => (
            <div className="flex flex-col" key={project.id}>
              <div className="flex justify-between items-center py-2">
                <h3 className="text-gray-500 text-[12px]">{project.title}</h3>
                <span className="text-gray-500 text-[12px]">
                  {project.progress === 100
                    ? "Complete!"
                    : `${project.progress}%`}
                </span>
              </div>
              <div className="bg-gray-200">
                <div
                  style={{ width: `${project.progress}%` }}
                  className={`h-4 rounded-full  ${colors[project.color]}`}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full grid md:grid-cols-1 lg:grid-cols-2 gap-5">
          {mainColors.map((color) => (
            <div
              style={{ backgroundColor: color.hex }}
              key={color.id}
              className="rounded-md p-5"
            >
              <h3
                className={
                  color.title === "Light" ? "text-[#858796]" : "text-white"
                }
              >
                {color.title}
              </h3>
              <small
                className={
                  color.hex === "#f8f9fc"
                    ? "text-[#00000080]"
                    : "text-[#ffffff80]"
                }
              >
                {color.hex}
              </small>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;
