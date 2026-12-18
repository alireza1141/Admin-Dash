"use client";

import React, { useState } from "react";
import { earnings } from "@/data/earnings.js";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { EllipsisVertical } from "lucide-react";

const EarningsChart = () => {
  const [show, setShow] = useState(false);
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="relative rounded-xl bg-white shadow-xl p-4 flex flex-col gap-4 w-full min-w-0 h-full min-h-0 border-2 border-gray-200">
      <div className="px-1 flex justify-between items-center">
        <h3 className="text-[#4e73df] text-[14px] font-semibold">
          Earnings Overview
        </h3>
        <button onClick={() => setShow(!show)}>
          <EllipsisVertical className="text-gray-400" size={16} />
        </button>
      </div>
      <hr className="text-gray-300 -mx-4" />
      <div className="w-full h-80 ">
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
          <LineChart data={earnings}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={formatCurrency} />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Line
              type="monotone"
              dataKey="earnings"
              stroke="#3B82F6"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EarningsChart;
