"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const LoginPage = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const loginSuccessful = useRouter();
  const [loginErr, setloginErr] = useState(false);

  function HandleLogin(e) {
    setData({ ...data, [e.target.name]: e.target.value });
    if (loginErr) {
      setloginErr(false);
    }
  }
  function HandleSubmit(e) {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      setloginErr(true);
      return;
    }

    if (data.email === user.email && data.password === user.password) {
      loginSuccessful.push("/");
    } else {
      setloginErr(true);
    }
  }

  return (
    <div className="bg-[#4e73df] h-screen  flex justify-center ">
      <div className="bg-white  grid lg:grid-cols-2  items-center mt-10 justify-center gap-8 p-7 md:p-10 rounded-lg md:w-[70%] w-[90%] lg:h-[60%] h-[65%]">
        <div className="w-full lg:block hidden">
          <Image
            src={"/login.svg"}
            width={500}
            height={500}
            alt="Login image"
          />
        </div>
        <form
          onSubmit={HandleSubmit}
          className="flex flex-col items-center gap-4 w-full "
        >
          <h1 className="text-2xl md:text-3xl text-gray-600 mb-5 mt-10 ">
            Welcome Back!
          </h1>

          <div className="flex flex-col gap-4 w-full items-center">
            <input
              name="email"
              onChange={HandleLogin}
              value={data.email}
              type="email"
              placeholder="Enter Email Address..."
              className="p-3 lg:px-4 px-15 border w-full border-gray-300 rounded-3xl focus:outline-none"
            />
            <input
              name="password"
              onChange={HandleLogin}
              value={data.password}
              type="password"
              placeholder="Password"
              className="p-3 px-4 border w-full border-gray-300 rounded-3xl focus:outline-none"
            />
            <div className="min-h-4">
              {loginErr && (
                <p className="text-red-500 text-xs">
                  Invalid email or password.
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#4e73df] p-3 px-4 rounded-3xl w-full text-white hover:bg-blue-600 duration-200"
          >
            Login
          </button>
          <Link
            href={"/register"}
            className="text-[#4e73df] hover:underline text-[13px] hover:text-blue-600  duration-200"
          >
            Create an Account!
          </Link>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
