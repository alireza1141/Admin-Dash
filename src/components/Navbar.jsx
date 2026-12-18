import React from "react";
import DashTitle from "./DashTitle";
import Link from "next/link";
import {
  FaceSlightlySmiling,
  SquareArrowRightEnter,
  UserRoundPlus,
} from "lucide-react";

const Navbar = () => {
  return (
    <div className="hidden md:block md:col-span-2 lg:col-span-2 bg-[#4e73df] py-4">
      <div className="text-center mb-3 lg:block md:hidden">
        <DashTitle title={"SB ADMIN"} white />
      </div>
      <div className="lg:hidden flex justify-center items-center p-3">
        <FaceSlightlySmiling className="text-white" size={40} />
      </div>
      <div className="px-5">
        <hr className="text-[#6B8AE8]" />
      </div>
      <div className="pt-3 flex flex-col">
        <div className="flex items-center justify-start gap-2 py-3 pl-8 hover:bg-[#6B8AE8] duration-200 hover:cursor-pointer ">
          <span>
            <SquareArrowRightEnter size={17} className="text-white" />
          </span>

          <Link
            href={"/login"}
            className=" text-white  translate-y-0.4 md:text-sm"
          >
            Login
          </Link>
        </div>

        <div className="flex items-center justify-start gap-2 py-3 pl-8 hover:bg-[#6B8AE8] duration-200 hover:cursor-pointer">
          <span>
            <UserRoundPlus size={17} className="text-white " />
          </span>

          <Link
            href={"/register"}
            className="text-white translate-y-0.5 md:text-sm"
          >
            Create Account
          </Link>
        </div>
      </div>
      <div className="px-5 mt-3">
        <hr className="text-[#6B8AE8]" />
      </div>
    </div>
  );
};

export default Navbar;
