"use client";
import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
import {
  Users,
  Phone,
  MessageCircle,
  Clock,
  Target,
  TrendingUp,
  Badge,
  Star,
  Flame,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import GraphDashboard from "../components/GraphDashboard";
import LeadDashboard from "../components/LeadDashboard ";
import CallDashboard from "../components/CallDashboard";
import Image from "next/image";
import sign from "../../public/sign.png";

const AgentDashboard = () => {
  const [selectedTab, setSelectedTab] = useState("งานวันนี้");

  const chartData = [
    { name: "ม.ค", value: 600234567.53 },
    { name: "ก.พ", value: 13359234567.53 },
    { name: "มี.ค", value: 7359234567.53 },
  ];

  const leadData = [
    {
      type: "Hot Lead",
      subtitle: "(Digital/Partner)",
      icon: <Users className="w-5 h-5" />,
      total: 34,
      processed: 25,
      remaining: 24,
      leadSla: 1,
      followRefer: 1,
      followReferRemaining: 10,
      followSla: 0,
      referReturnSla: 0,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      type: "Outbound Lead",
      subtitle: "(Internal / topup / BAY)",
      icon: <Phone className="w-5 h-5" />,
      total: 80,
      processed: "80/80",
      remaining: 80,
      leadSla: 0,
      followRefer: 1,
      followReferRemaining: 0,
      followSla: 20,
      referReturnSla: 2,
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
  ];

  const performanceData = [
    { label: "Not Ready", value: "01:00:00", percentage: 100 },
    { label: "Handling New", value: "03:00:00", percentage: 100 },
    { label: "Handling Follow", value: "04:00:00", percentage: 100 },
    { label: "Talk New", value: "01:02:15", percentage: null },
    { label: "Talk Follow", value: "01:42:00", percentage: null },
    { label: "Hold New", value: "00:15:15", percentage: 2 },
    { label: "Hold Follow", value: "00:54:00", percentage: 10 },
    { label: "Wrap New", value: "00:20:15", percentage: 2 },
    { label: "Wrap Follow", value: "00:39:15", percentage: null },
    { label: "Chat New", value: "01:18:00", percentage: 15 },
    { label: "Chat Follow", value: "01:42:00", percentage: 20 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="grid grid-cols-1">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-800">
              งานของวันนี้และงานที่ทำไม่เสร็จ
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedTab("งานวันนี้")}
                className={`px-4 py-2 rounded-lg font-medium ${
                  selectedTab === "งานวันนี้"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-[#404954] border"
                }`}
              >
                งานวันนี้
              </button>
              <button
                onClick={() => setSelectedTab("งานพรุ่งนี้")}
                className={`px-4 py-2 rounded-lg font-medium ${
                  selectedTab === "งานพรุ่งนี้"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-[#404954] border"
                }`}
              >
                งานพรุ่งนี้
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-4 items-stretch">
          {/* Component 1 - งานใหม่ที่ได้รับวันนี้ */}
          <div className="flex-[3] flex flex-col bg-white rounded-lg shadow-sm p-4 bor">
            <h2 className="text-lg font-bold text-[#4F79F6] mb-5 text-center flex items-center justify-center gap-2">
              {/* <div className="relative bg-blue-600 rounded-full p-1">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div> */}
              งานใหม่ที่ได้รับวันนี้
            </h2>

            <div className="rounded-lg flex-1 flex flex-col gap-2">
              {/* Hot Lead Block */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-30">
                <div className="flex justify-center items-center px-4 py-4 w-44">
                  <div className="flex flex-col items-center gap-3 p-4">
                    <div className="rounded-full">
                      <Flame className="w-6 h-6 text-[#4F79F6]" />
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-gray-800 text-sm whitespace-nowrap">Hot Lead</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ได้รับ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-lg">80</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-lg">80</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D] text-center">
                        <div>Lead ไหล</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-lg">80</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outbound Lead Block */}
              <div className="flex bg-[#F6F9FE] rounded-2xl">
                <div className="flex justify-center items-center px-4 py-4 w-44">
                  <div className="flex flex-col items-center gap-3 p-4">
                    <div className="rounded-full bg-[#4F79F6]">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-gray-800 text-sm whitespace-nowrap">Outbound Lead</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ได้รับ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">80</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">80</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#FEEBED] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D]">งานถูกดึง</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">0</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inbound Lead Block */}
              <div className="flex bg-[#F6F9FE] rounded-2xl">
                <div className="flex justify-center items-center px-4 py-4 w-44">
                  <div className="flex flex-col items-center gap-3 p-4">
                    <div className="rounded-full bg-[#4F79F6]">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-gray-800 text-sm whitespace-nowrap">Inbound Lead</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ได้รับ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">15</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">12</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D]">งานถูกดึง</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">3</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Component 2 - งานที่ต้อง Follow */}
          <div className="flex-[3] flex flex-col bg-white rounded-lg shadow-sm p-4">
            <h2 className="text-lg font-bold text-[#4F79F6] mb-5 text-center flex items-center justify-center gap-2">
              <div className="relative rounded-full p-1">
                {/* <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12,6 12,12 16,14"></polyline>
                </svg> */}
              </div>
              งาน Follow/Refer/Return ที่ต้องทำ
            </h2>

            <div className="rounded-lg flex-1 flex flex-col gap-2">
              {/* Follow Up Hot Leads */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-30">

                <div className="flex flex-1 p-3 gap-2 items-stretch">

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ต้องทำ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">15</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">15</div>
                    </div>
                  </div>

                   <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D] text-center">
                        <div>งาน Follow</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">2</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D] text-center">
                        <div>งาน Refer/Return</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">2</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Refer Return */}
              <div className="flex bg-[#F6F9FE] rounded-2xl">
                <div className="flex flex-1 p-3 gap-2 items-stretch">
                   <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ต้องทำ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">8</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ทำ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">8</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D] text-center">
                        <div>งาน Follow</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">1</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-red-600 text-center">
                        <div>งาน Refer/Return</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">2</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quality Check */}
              <div className="flex bg-[#F6F9FE] rounded-2xl">
                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ต้องทำ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">5</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#404954]">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-xl">5</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D] text-center">
                        <div>งาน Follow</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">1</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-red-100 text-center h-18 flex items-center justify-center">
                      <div className="text-sm text-[#EF3A4D] text-center">
                        <div>งาน Refer/Return</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-xl">2</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

                    {/* Component 3 - สรุปงานทั้งหมด */}
          <div className="flex-[1] flex flex-col bg-white rounded-lg shadow-sm p-4">
            <h2 className="text-lg font-bold text-[#4F79F6] mb-5 text-center">
              งานทั้งหมดที่ทำวันนี้
            </h2>
            
            <div className="rounded-lg flex-1 flex flex-col gap-2">
              {/* งานใหม่ */}
              <div className="flex bg-white rounded-2xl flex-1 border-1 border-[#e8edf3]">
                <div className="flex flex-col justify-center items-center p-4 w-full">
                  <div className="text-center">
                    <div className="font-bold text-[#4F79F6] text-2xl">175</div>
                  </div>
                </div>
              </div>

              {/* งาน Follow */}
              <div className="flex bg-white rounded-2xl flex-1 border-1 border-[#e8edf3]">
                <div className="flex flex-col justify-center items-center p-4 w-full">
                  <div className="text-center">
                    <div className="font-bold text-[#4F79F6] text-2xl">28</div>
                  </div>
                </div>
              </div>

              {/* งานรวม */}
              <div className="flex bg-white rounded-2xl flex-1 border-1 border-[#e8edf3]">
                <div className="flex flex-col justify-center items-center p-4 w-full">
                  <div className="text-center">
                    <div className="font-bold text-[#4F79F6] text-2xl">203</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Revenue Progress */}
        <div className="bg-white rounded-lg p-5 h-228 border-1 border-[#e8edf3] mb-4">
          <GraphDashboard />
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg h-228 border-1 border-[#e8edf3] mb-4">
          <LeadDashboard />
        </div>

        {/* Activity Summary */}
        <div className="bg-white rounded-lg h-228 border-1 border-[#e8edf3] mb-4">
          <CallDashboard />
        </div>
      </div>
    </div>
  );
};
export default AgentDashboard;
