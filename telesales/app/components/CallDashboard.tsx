'use client';
import React from 'react';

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
      followTime: "01:42:00"
    },
    {
      label: "Hold",
      newPercentage: 2,
      newTime: "00:15:15",
      followPercentage: 10,
      followTime: "00:54:00"
    },
    {
      label: "Wrap",
      newPercentage: 3,
      newTime: "00:20:15",
      followPercentage: 7,
      followTime: "00:39:15"
    },
    {
      label: "Chat",
      newPercentage: 15,
      newTime: "01:18:00",
      followPercentage: 20,
      followTime: "01:42:00"
    }
  ]
}) => { 
  return (
    <div className="max-w-4xl mx-auto bg-white font-sans rounded-lg  p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-2 w-full">
        <span className="text-blue-500 text-lg font-bold">เวลาทำงานของฉัน ณ วันที่</span>
        <span className="text-green-500 text-sm font-bold">{date}</span>
        {/* <span className="text-gray-400 text-sm ml-auto">(ข้อมูลล่าสุด ณ เวลา 23:00)</span> */}
      </div>

      {/* Top Status Cards */}
      <div className="flex gap-4 w-full">
        <div className="flex flex-col items-center p-4 bg-gray-100 rounded-lg flex-1 h-35">
          <span className="text-gray-700 font-medium mb-2 text-sm">Not Ready</span>
          <span className="text-blue-500 text-sm font-medium">100%</span>
          <span className="text-gray-600 text-2xl font-bold">{notReadyTime}</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-gray-100 rounded-lg flex-1">
          <span className="text-gray-700 font-medium mb-2 text-sm">Handling New</span>
          <span className="text-blue-500 text-sm font-medium">100%</span>
          <span className="text-gray-600 text-2xl font-bold">{handlingNewTime}</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-gray-100 rounded-lg flex-1">
          <span className="text-gray-700 font-medium mb-2 text-sm">Handling Follow</span>
          <span className="text-blue-500 text-sm font-medium">100%</span>
          <span className="text-gray-600 text-2xl font-bold">{handlingFollowTime}</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="flex flex-col gap-6 w-full">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center gap-4 w-full">
            {/* Label */}
            <div className="w-13 text-gray-700 font-medium text-right">
              {metric.label} :
            </div>
            
            {/* New Column */}
            <div className="flex flex-col items-center p-3 bg-gray-100 rounded-lg flex-1 h-35">
              <span className="text-gray-700 font-medium mb-1">{metric.label} New</span>
              <span className="text-blue-500 text-sm font-medium">{metric.newPercentage}%</span>
              <span className="text-gray-600 text-xl font-bold">{metric.newTime}</span>
            </div>
            
            {/* Follow Column */}
            <div className="flex flex-col items-center p-3 bg-gray-100 rounded-lg flex-1 h-35">
              <span className="text-gray-700 font-medium mb-1">{metric.label} Follow</span>
              <span className="text-blue-500 text-sm font-medium">{metric.followPercentage}%</span>
              <span className="text-gray-600 text-xl font-bold">{metric.followTime}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CallDashboard;