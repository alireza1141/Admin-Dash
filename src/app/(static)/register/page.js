"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import * as yup from "yup";

const validationSchema = yup.object({
  firstName: yup.string().required("First name is required"),

  lastName: yup.string().required("Last name is required"),

  email: yup
    .string()
    .required("Please enter a valid email address")
    .email("Please enter a valid email address"),

  password: yup
    .string()
    .required("Password is required")
    .min(8, "Minimum 8 characters"),

  repeatPassword: yup
    .string()
    .required("Password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
});

const RegisterPage = () => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const [errors, setErrors] = useState({});
  const successRegister = useRouter();

  const Handlesubmit = async (e) => {
    e.preventDefault();

    try {
      await validationSchema.validate(data, { abortEarly: false });
      const user = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
      };
      localStorage.setItem("user", JSON.stringify(user));
      successRegister.push("/");
    } catch (error) {
      if (error?.inner) {
        setErrors({});
        const newErrors = {};

        error.inner.forEach((err) => {
          newErrors[err.path] = err.message;
        });

        setErrors(newErrors);
      }
    }
  };

  return (
    <div className="bg-[#4e73df] h-screen  flex justify-center ">
      <div className="bg-white  grid lg:grid-cols-2 items-center mt-10 justify-center gap-7 p-6 md:p-10 rounded-lg  md:w-[55%] w-[70%] lg:w-[80%] lg:h-[60%] h-[60%]">
        <div className="w-full lg:block hidden">
          <Image
            src={"/AddUser.svg"}
            width={500}
            height={500}
            alt="Login image"
          />
        </div>
        <form
          onSubmit={Handlesubmit}
          className="flex flex-col items-center gap-1 w-full"
        >
          <h1 className=" text-lg md:text-2xl lg:text-3xl text-gray-600 mb-5 text-center">
            Create an Account!
          </h1>
          <div className="sm:grid grid-cols-1 lg:flex justify-between items-center gap-3 w-full">
            <div className="flex flex-col items-center w-full">
              <input
                type="text"
                placeholder="First Name"
                value={data.firstName}
                onChange={(e) =>
                  setData({ ...data, firstName: e.target.value })
                }
                className="p-3 px-3 border w-full border-gray-300 rounded-3xl focus:outline-none"
              />
              <div className="min-h-4">
                {errors.firstName && (
                  <p className="text-red-500 text-xs">{errors.firstName}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center w-full">
              <input
                type="text"
                placeholder="Last Name"
                value={data.lastName}
                onChange={(e) => setData({ ...data, lastName: e.target.value })}
                className="p-3 px-3 border w-full border-gray-300 rounded-3xl focus:outline-none"
              />
              <div className="min-h-4">
                {errors.lastName && (
                  <p className="text-red-500 text-xs">{errors.lastName}</p>
                )}
              </div>
            </div>
          </div>

          <input
            type="email"
            placeholder="Enter Email Address..."
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            className="p-3 px-4 border w-full border-gray-300 rounded-3xl focus:outline-none"
          />
          <div className="min-h-4">
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          <div className="md:grid grid-cols-1 lg:flex justify-between items-center gap-3 w-full">
            <div className="flex flex-col items-center w-full">
              <input
                value={data.password}
                type="password"
                placeholder="Password"
                className="p-3 px-4 border w-full border-gray-300 rounded-3xl focus:outline-none"
                onChange={(e) => setData({ ...data, password: e.target.value })}
              />
              <div className="min-h-4">
                {errors.password && (
                  <p className="text-red-500 text-xs">{errors.password}</p>
                )}
              </div>
            </div>
            <div className="flex flex-col items-center w-full">
              <input
                value={data.repeatPassword}
                type="password"
                placeholder="Repeat Password"
                className="p-3 px-4 border w-full border-gray-300 rounded-3xl focus:outline-none"
                onChange={(e) =>
                  setData({ ...data, repeatPassword: e.target.value })
                }
              />
              <div className="min-h-4">
                {errors.repeatPassword && (
                  <p className="text-red-500 text-xs">
                    {errors.repeatPassword}
                  </p>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#4e73df] p-3 px-4 rounded-3xl w-full text-white hover:bg-blue-600 duration-200"
          >
            Register Account
          </button>
          <Link
            href={"/login"}
            className="text-[#4e73df] hover:underline text-[13px] hover:text-blue-600  duration-200 text-center mt-2"
          >
            Already have an account? Login!
          </Link>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
