import DashTitle from "@/components/DashTitle";
import { House } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <Image
        src={"/404.png"}
        width={400}
        height={300}
        alt="picture for 404-Not found page"
      />
      <h1 className="text-4xl font-extrabold mb-2 text-center">
        Page Not Found!
      </h1>
      <h2 className="text-sm sm:text-base md:text-lg text-center">
        The page you're looking for doesn't exist or may have been moved!
      </h2>
      <button className="flex justify-center items-center gap-1 p-4 bg-blue-700 rounded-2xl mt-3 text-white hover:bg-blue-600 duration-200 hover:cursor-pointer">
        <span>
          <House />
        </span>
        <Link className="translate-y-0.5" href={"/"}>
          Return to Dashboard
        </Link>
      </button>
    </div>
  );
};

export default NotFoundPage;
