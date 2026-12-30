"use client";
import {
  Bell,
  CircleUserRound,
  Mail,
  Search,
  SquareArrowRightEnter,
  TextAlignJustify,
  UserRoundPlus,
  X,
} from "lucide-react";
import React, { useState } from "react";
import UserProfile from "./UserProfile";
import Link from "next/link";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  function HandleHeader() {
    setShow(!show);
    setOpen(false);
  }

  return (
    <>
      <div className="relative">
        <header className="flex justify-between items-center px-5 md:px-7 py-2 shadow-md ">
          <div className="md:flex items-center p-2 rounded-lg lg:w-[30%] hidden">
            <input
              type="text"
              placeholder="Search for..."
              className=" w-full outline-none border border-transparent focus:border-gray-300 p-2 rounded-lg rounded-r-none"
            />
            <button className="bg-[#4e73df] p-2 rounded-lg rounded-l-none hover:bg-blue-700 duration-200">
              <Search className=" text-white " />
            </button>
          </div>

          <button onClick={HandleHeader} className="pl-1">
            <TextAlignJustify className="text-[#4e73df] md:hidden" size={18} />
          </button>

          <div className="flex justify-between items-center gap-5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setOpen(!open)}
                className=" p-2 rounded-lg rounded-l-none hover:bg-gray-600 duration-200 md:hidden"
              >
                <Search className=" text-gray-400" size={17} />
              </button>
              <div className="p-2 hover:bg-gray-300 rounded-md duration-200">
                <Bell size={17} className="text-gray-500 cursor-pointer" />
              </div>
              <div className="p-2 hover:bg-gray-300 rounded-md duration-200">
                <Mail size={17} className="text-gray-500 cursor-pointer" />
              </div>
            </div>

            <div className="flex justify-center items-center gap-2">
              <UserProfile />
              <img
                className="w-10 rounded full"
                src="/profile icon.png"
                alt="profile picture"
              />
            </div>
          </div>
        </header>

        {open && (
          <div className="flex items-center p-4 rounded-md z-70 absolute bg-white shadow-xl w-[95%] justify-center top-full left-1/2 -translate-x-1/2">
            <input
              type="text"
              placeholder="Search for..."
              className=" w-full outline-none border border-transparent focus:border-gray-300 p-2 rounded-lg rounded-r-none"
            />
            <button className="bg-[#4e73df] p-2 rounded-lg rounded-l-none hover:bg-blue-700 duration-200">
              <Search className=" text-white " />
            </button>
          </div>
        )}
      </div>

      <div
        className={`${show ? " w-full left-0 top-0 h-full z-20" : "-left-full"} bg-[#4e73df] duration-300 fixed md:hidden flex flex-col items-start gap-4`}
      >
        <div className="flex justify-start px-4 pt-4">
          <button onClick={() => setShow(!show)}>
            <X size={40} className="text-white" />
          </button>
        </div>
        <div className="w-full p-8 ">
          <div className="bg-[#3457D5] flex flex-col items-center p-5 rounded-2xl ">
            <div className="flex justify-center items-center  gap-3 mb-5">
              <CircleUserRound size={40} className="text-white" />
              <p className="text-white text-xl">Account Options</p>
            </div>
            <div className="flex flex-col gap-3 ">
              <Link
                href={"/login"}
                onClick={() => setShow(false)}
                className="flex justify-start gap-2 border border-white py-2 px-3 rounded-xl"
              >
                <SquareArrowRightEnter className="text-white" />
                <p className="text-white translate-y-0.5">Login</p>
              </Link>

              <Link
                href={"/register"}
                onClick={() => setShow(false)}
                className="flex justify-center bg-white gap-1 py-2 px-3 rounded-xl"
              >
                <UserRoundPlus className="text-blue-700" />
                <p className="text-blue-700 translate-y-0.5">Create Account</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
