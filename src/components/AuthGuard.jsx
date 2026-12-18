"use client";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const AuthGuard = ({ children }) => {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const isUser = localStorage.getItem("user");

    if (!isUser) {
      const timer = setTimeout(() => {
        router.replace("/login");
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setAuthorized(true);
    }
  }, []);

  return authorized ? (
    children
  ) : (
    <div className="flex items-center justify-center h-screen w-full">
      <LoaderCircle className="animate-spin text-[#4e73df]" />
    </div>
  );
};

export default AuthGuard;
