import { stats } from "@/data/stats.js";
import StatsCard from "@/components/StatsCard.jsx";
import EarningsChart from "@/components/EarningsChart.jsx";
import TrafficSources from "@/components/TrafficSources.jsx";
import { ArrowDownToLine } from "lucide-react";
import Projects from "@/components/Projects.jsx";
import Illustrations from "@/components/Illustrations.jsx";
import DashTitle from "@/components/DashTitle";
export default function Home() {
  return (
    <div>
      <div className="flex justify-between items-center pr-7 pl-2 md:pl-4 py-2">
        <DashTitle title={"Dashboard"} full />
        <button className="bg-[#4e73df] md:flex justify-between items-center gap-1 px-2 py-2 rounded-md hover:bg-blue-700 duration-200 hidden">
          <ArrowDownToLine
            className=" text-blue-200"
            size={17}
            strokeWidth={3}
          />
          <small className="text-white ">Generate Report</small>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-5 md:px-7 pb-5 pt-0 w-full">
        {stats.map((stat) => (
          <StatsCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            color={stat.color}
            icon={stat.icon}
          />
        ))}
      </div>
      <div className="grid  lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-5 py-3 px-5 md:px-7">
        <div>
          <EarningsChart />
        </div>

        <div>
          <TrafficSources />
        </div>
      </div>

      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-5 py-3 px-5 md:px-7">
        <Projects />
        <Illustrations />
      </div>
    </div>
  );
}
