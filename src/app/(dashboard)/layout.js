import AuthGuard from "@/components/AuthGuard";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import React from "react";

const LayoutPage = ({ children }) => {
  return (
    <AuthGuard>
      <div className="min-h-full grid grid-cols-12 bg-white">
        <Navbar />
        <main className="col-span-full md:col-span-10 lg:col-span-10 bg-gray-100">
          <Header />
          {children}
          <footer className="py-8 mt-5 flex justify-center items-center">
            <p className="text-[#858796] text-[14px]">
              Copyright © Ali Khatibi 2026
            </p>
          </footer>
        </main>
      </div>
    </AuthGuard>
  );
};

export default LayoutPage;
