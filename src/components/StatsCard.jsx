import {
  BookCheck,
  DollarSign,
  MessagesCircle,
  NotepadText,
} from "lucide-react";
import React from "react";

const StatsCard = ({ value, title, icon, color }) => {
  const icons = {
    notepad: <NotepadText />,
    dollar: <DollarSign />,
    tick: <BookCheck />,
    chat: <MessagesCircle />,
  };

  const colors = {
    blue: {
      border: "border-blue-500",
      text: "text-blue-500",
    },
    green: {
      border: "border-green-400",
      text: "text-green-400",
    },
    purple: {
      border: "border-sky-400",
      text: "text-sky-400",
    },
    orange: {
      border: "border-yellow-500",
      text: "text-yellow-500",
    },
  };

  return (
    <div
      className={`border-l-4 ${colors[color].border} w-full flex justify-between items-center bg-white shadow-[0_4px_8px_rgba(0,0,0,0.2)]  p-5  rounded-lg`}
    >
      <div>
        <small className={colors[color].text}>{title}</small>
        <p className="text-gray-600 font-[600]">{value}</p>
      </div>
      <span className="text-gray-400">{icons[icon]}</span>
    </div>
  );
};

export default StatsCard;
