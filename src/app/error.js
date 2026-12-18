"use client";
import { RotateCw } from "lucide-react";
import Image from "next/image";
import React from "react";

const Error = ({ reset }) => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <Image
        src={"/error.png"}
        width={400}
        height={300}
        alt="picture for Error page"
      />
      <h1 className="text-4xl font-extrabold mb-2 text-center">
        Internal Server Error
      </h1>
      <h2 className="text-sm sm:text-base md:text-lg text-center px-2">
        The server encountered an unexpected condition and could not complete
        your request.
      </h2>
      <button
        onClick={reset}
        className="flex justify-center items-center gap-1 p-4 bg-blue-700 rounded-2xl mt-4 text-white hover:bg-blue-600 duration-200 hover:cursor-pointer"
      >
        <span>
          <RotateCw />
        </span>
        <span className="translate-y-0.5">Try Again</span>
      </button>
    </div>
  );
};

export default Error;
