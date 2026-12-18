"use client";

import React, { useEffect, useState } from "react";

const UserProfile = () => {
  const [userName, setUserName] = useState("");
  const [notUser, setNotUser] = useState(false);
  useEffect(() => {
    const username = JSON.parse(localStorage.getItem("user"));
    if (!username) {
      setNotUser(true);
      return;
    } else {
      setUserName(username.firstName + " " + username.lastName);
    }
  }, []);
  return (
    <small className="text-gray-500 sm:block hidden">
      {notUser ? "User Name" : userName}
    </small>
  );
};

export default UserProfile;
