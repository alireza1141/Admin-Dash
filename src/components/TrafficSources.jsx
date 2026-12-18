"use client";

import React, { useState } from "react";
import { trafficSources } from "@/data/trafficSources";

import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { EllipsisVertical } from "lucide-react";

const TrafficSources = () => {
  const [show, setShow] = useState(false);
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="w-full min-w-0 h-full min-h-0 relative rounded-xl bg-white shadow-xl p-4 flex flex-col gap-4  border-2 border-gray-200">
      <div className="px-1 flex justify-between items-center">
        <h3 className="text-[#4e73df] text-[14px] font-semibold">
          Revenue Sources
        </h3>
        <button onClick={() => setShow(!show)}>
          <EllipsisVertical className="text-gray-400" size={16} />
        </button>
      </div>
      <hr className="text-gray-300 -mx-4" />

      <div className="w-full h-80">
        <div
          className={
            show
              ? "w-[200px] shadow-2xl border border-gray-300 mr-5 p-2  rounded-lg h-auto bg-white z-50 absolute right-0 top-20 flex flex-col gap-2"
              : "hidden"
          }
        >
          <p className="text-gray-400 text-[12px]">DROPDOWN HEADER:</p>

          <div className="flex flex-col gap-1 ">
            <small className="text-gray-700 hover:bg-gray-300 duration-200 rounded-lg p-2 cursor-pointer">
              Action
            </small>
            <small className="text-gray-700 hover:bg-gray-300 duration-200 rounded-lg p-2 cursor-pointer">
              Another action
            </small>
            <small className="text-gray-700 hover:bg-gray-300 duration-200 rounded-lg p-2 cursor-pointer">
              Something else here
            </small>
          </div>
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={trafficSources}
              dataKey="value"
              nameKey="name"
              innerRadius={85}
              outerRadius={110}
              paddingAngle={1}
            >
              {trafficSources.map((source) => (
                <Cell key={source.name} fill={source.color} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrafficSources;
