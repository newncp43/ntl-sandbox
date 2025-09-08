"use client";
import React from "react";

interface CallMetric {
  label: string;
  newPercentage: number;
  newTime: string;
  followPercentage: number;
  followTime: string;
}

interface CallDashboardProps {
  date?: string;
  notReadyTime?: string;
  handlingNewTime?: string;
  handlingFollowTime?: string;
  metrics?: CallMetric[];
}

const CallDashboard: React.FC<CallDashboardProps> = ({
  date = "21/02/2568",
  notReadyTime = "01:00:00",
  handlingNewTime = "03:00:00",
  handlingFollowTime = "04:00:00",
  metrics = [
    {
      label: "Talk",
      newPercentage: 12,
      newTime: "01:02:15",
      followPercentage: 20,
      followTime: "01:42:00",
    },
    {
      label: "Hold",
      newPercentage: 2,
      newTime: "00:15:15",
      followPercentage: 10,
      followTime: "00:54:00",
    },
    {
      label: "Wrap",
      newPercentage: 3,
      newTime: "00:20:15",
      followPercentage: 7,
      followTime: "00:39:15",
    },
    {
      label: "Chat",
      newPercentage: 15,
      newTime: "01:18:00",
      followPercentage: 20,
      followTime: "01:42:00",
    },
  ],
}) => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg p-3">
      {/* Header */}
      <div className="flex items-center gap-2 w-full mt-3">
        <span className="text-[#4F79F6] text-[14px] font-bold">
          เวลาทำงานของฉัน ณ วันที่
        </span>
        <span className="text-green-500 text-[12px] font-bold rounded-full bg-[#E5F5ED] px-2.5">
          {date}
        </span>
        <span className="text-gray-500 text-[10px] ml-auto">
          (ข้อมูลอัปเดต ณ เวลา 08:00){" "}
        </span>
      </div>

      {/* Top Status Cards */}
      <div className="flex gap-2 w-full mt-4.5 mb-3">
        <div className="flex flex-col items-center justify-center rounded-lg flex-1 h-30 text-center overflow-hidden border border-[#e8edf3]">
          <div className="pt-4 pb-2 px-3 w-full bg-[#F5F5F5] rounded-t-lg">
            <span className="text-[#404954] font-semibold text-[12px] ">
              Not Ready
            </span>
          </div>
          <div className="pt-2 pb-4 px-3 w-full space-y-1 bg-white rounded-b-lg ">
             <span className="text-[#4F79F6] text-[12px] font-bold inline-block bg-blue-100 rounded-lg px-2">
              100%
            </span>
            <span className="text-[#808A99] text-2xl font-bold block">
              {notReadyTime}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg flex-1 h-30 text-center overflow-hidden border border-[#e8edf3]">
          <div className="pt-4 pb-2 px-3 w-full bg-[#F5F5F5] rounded-t-lg">
            <span className="text-[#404954] font-semibold text-[12px] ">
              Handling New
            </span>
          </div>
          <div className="w-full border-t border-[#F5F5F5]"></div>
          <div className="pt-2 pb-4 px-3 w-full space-y-1 bg-white">
             <span className="text-[#4F79F6] text-[12px] font-bold inline-block bg-blue-100 rounded-lg px-2">
              100%
            </span>
            <span className="text-[#808A99] text-2xl font-bold block">
              {handlingNewTime}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg flex-1 h-30 text-center overflow-hidden border border-[#e8edf3]">
          <div className="pt-4 pb-2 px-3 w-full bg-[#F5F5F5] rounded-t-lg ">
            <span className="text-[#404954] font-semibold text-[12px] ">
              Handling Follow
            </span>
          </div>
          <div className="w-full border-t border-[#F5F5F5]"></div>
          <div className="pt-2 pb-4 px-3 w-full space-y-1 bg-white ">
            <span className="text-[#4F79F6] text-[12px] font-bold inline-block bg-blue-100 rounded-lg px-2">
              100%
            </span>
            <span className="text-[#808A99] text-2xl font-bold block">
              {handlingFollowTime}
            </span>
          </div>
        </div>
      </div>
      {/* Metrics Grid */}
      <div className="flex flex-col w-full mt-3">
        {metrics.map((metric, index) => (
          <div
              key={index}
              className={`flex items-center gap-2 w-full bg-[#F6F9FE] px-3 rounded-lg ${
                index !== metrics.length - 1 ? 'mb-3' : ''
              }`}
            >
            {/* Label */}
            <div className="w-21 px-4 text-[#404954] font-bold text-right">
              {metric.label} :
            </div>
            {/* New Column */}
            <div className="flex flex-col items-center justify-center rounded-lg flex-1 h-32 text-center overflow-hidden">
              <div className="p-1 w-full bg-[#F5F5F5] rounded-t-lg border border-b-0 border-[#e8edf3]">
                <span className="text-[#404954] font-semibold text-[12px] ">
                  {metric.label} New
                </span>
              </div>
              <div className="w-full border-t border-[#F5F5F5]"></div>
              <div className="p-1 w-full space-y-1 bg-white rounded-b-lg border border-[#e8edf3]">
                <span className="text-[#4F79F6] text-[12px] font-bold inline-block bg-blue-100 rounded-lg px-2">
                  {metric.newPercentage}%
                </span>
                <span className="text-[#808A99] text-2xl font-bold block">
                  {metric.newTime}
                </span>
              </div>
            </div>
            {/* Follow Column */}
            <div className="flex flex-col items-center justify-center rounded-lg flex-1 h-30 text-center overflow-hidden">
              <div className="p-1 w-full bg-[#F5F5F5] rounded-t-lg border border-b-0 border-[#e8edf3]">
                <span className="text-[#404954] font-semibold text-[12px] ">
                  {metric.label} Follow
                </span>
              </div>
              <div className="w-full border-t border-[#F5F5F5]"></div>
              <div className="p-1 w-full space-y-1 bg-white rounded-b-lg border border-[#e8edf3]">
                <span className="text-[#4F79F6] text-[12px] font-bold inline-block bg-blue-100 rounded-lg px-2">
                  {metric.followPercentage}%
                </span>
                <span className="text-[#808A99] text-2xl font-bold block">
                  {metric.followTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CallDashboard;