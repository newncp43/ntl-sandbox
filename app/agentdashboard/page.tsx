"use client";
import React, { useState } from "react";
import {
  Users,
  Phone,
  Flame,
} from "lucide-react";
import GraphDashboard from "../components/GraphDashboard";
import LeadDashboard from "../components/LeadDashboard ";
import CallDashboard from "../components/CallDashboard";
import Image from "next/image";
import sign from "../../public/sign.png";
import Breadcrumb from "../components/breadcrumb";
import ChatMessage from "../components/ChatMessage";

type BreadcrumbItem = {
  label: string;
  href?: string;
  isActive?: boolean;
};

const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'หน้าหลัก', href: '/' },
    { label: 'Dashboard', href: '/agentdashboard' },
];

const AgentDashboard = () => {
  const [selectedTab, setSelectedTab] = useState("งานวันนี้");

  const chartData = [
    { name: "ม.ค", value: 600234567.53 },
    { name: "ก.พ", value: 13359234567.53 },
    { name: "มี.ค", value: 7359234567.53 },
  ];

  // Data for today's work
  const todayData = {
    hotLead: { received: 123, completed: 80, overSla: 80 },
    outbound: { received: 80, completed: 80, pulled: 0 },
    inbound: { received: 15, completed: 12, pulled: 3 },
    totalNew: 175,
    totalFollow: 28,
    totalAll: 203
  };

  const [expanded, setExpanded] = useState(false);

  // Data for tomorrow's work (all zeros for new work)
  const tomorrowData = {
    hotLead: { received: 0, completed: 0, overSla: 0 },
    outbound: { received: 0, completed: 0, pulled: 0 },
    inbound: { received: 0, completed: 0, pulled: 0 },
    totalNew: 0,
    totalFollow: 28, // Keep follow-up work
    totalAll: 28
  };

  // Select data based on active tab
  const currentData = selectedTab === "งานวันนี้" ? todayData : tomorrowData;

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
      <div className="bg-gray-50 mb-4">
          <div className="ml-2">
            <Breadcrumb
              items={breadcrumbItems}
            />
        </div>
      </div>
      <div className="bg-white rounded-lg  p-4 border border-[#e8edf3] ">
        <div className="grid grid-cols-1">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-[20px] font-bold text-gray-800">
              งานของฉันวันนี้และงานที่ทำไม่เสร็จ
            </h1>
            <div role="tablist" aria-label="งาน" className="inline-flex rounded-lg border border-[#4F79F6] overflow-hidden">
              <button
                role="tab"
                aria-selected={selectedTab === "งานวันนี้"}
                onClick={() => setSelectedTab("งานวันนี้")}
                className={`px-12 py-1.5 ${
                  selectedTab === "งานวันนี้" 
                    ? "bg-[#4F79F6] text-white font-bold text-[14px]" 
                    : "bg-white text-gray-400 font-bold text-[14px]"
                }`}
              >
                งานวันนี้
              </button>

              <button
                role="tab"
                aria-selected={selectedTab === "งานพรุ่งนี้"}
                onClick={() => setSelectedTab("งานพรุ่งนี้")}
                className={`px-12 py-1.5 font-bold ${
                  selectedTab === "งานพรุ่งนี้" 
                    ? "bg-[#4F79F6] text-white font-bold text-[14px]" 
                    : "bg-white text-gray-400 font-bold text-[14px]"
                }`}
              >
                งานพรุ่งนี้
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-4 items-stretch">
          {/* Component 1 - งานใหม่ที่ได้รับวันนี้ */}
          <div className="flex-[3] flex flex-col bg-white border-r border-[#e8edf3] pr-4">
            <h2 className="text-[18px] font-bold text-[#4F79F6] mb-5 text-center flex items-center justify-center gap-2">
                <Image
                  src="/sign (1).png"
                  width={35}
                  height={35}
                  alt="new logo"
                />
              งานใหม่ที่ได้รับวันนี้
            </h2>

            <div className="rounded-lg flex-1 flex flex-col gap-2">
              {/* Hot Lead Block */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-[100px]">
                <div className="flex justify-center items-center px-4 py-4 w-30">
                  <div className="flex flex-col items-center gap-3 p-4">
                    <div className="rounded-full">
                      {/* <Flame className="w-6 h-6 text-[#4F79F6]" /> */}
                      <Image
                        src="/flame.svg"
                        width={20}
                        height={20}
                        alt="flame icon"
                        className="text-[#4F79F6]"
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-gray-800 text-[12px] whitespace-nowrap">Hot Lead</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3] h-[76px]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-[40px] flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ได้รับ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-[36px]">
                      <div className="font-bold text-[#4F79F6] text-[18px]">{currentData.hotLead.received}</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-[40px] flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-[36px]">
                      <div className="font-bold text-[#4F79F6] text-[18px]">{currentData.hotLead.completed}</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3] h-[76px]">
                    <div className="p-1 bg-[#FEEBED] text-center flex items-center justify-center h-[40px]">
                      <div className="text-[12px] text-[#EF3A4D] text-center font-semibold">
                        <div>Lead ไหล</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-[36px]">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">{currentData.hotLead.overSla}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outbound Lead Block */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-[100px]">
                <div className="flex justify-center items-center px-4 py-4 w-30">
                  <div className="flex flex-col items-center gap-3 p-4">
                    <div className="rounded-full">
                      <Image
                        src="/inbound.svg"
                        width={22}
                        height={22}
                        alt="inbound icon"
                        className="text-white"
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-gray-800 text-[12px] whitespace-nowrap">Outbound Lead</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ได้รับ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">{currentData.outbound.received}</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">{currentData.outbound.completed}</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#FEEBED] text-center h-14 flex items-center justify-center font-semibold">
                      <div className="text-[12px] text-[#EF3A4D]">งานถูกดึง</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">{currentData.outbound.pulled}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inbound Lead Block */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-[100px]">
                <div className="flex justify-center items-center px-4 py-4 w-30">
                  <div className="flex flex-col items-center gap-3 p-4">
                      <div className="rounded-full">
                      <Image
                        src="/outbound.svg"
                        width={22}
                        height={22}
                        alt="outbound icon"
                        className="text-white"
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-gray-800 text-[12px] whitespace-nowrap">Inbound Lead</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ได้รับ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">{currentData.inbound.received}</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">{currentData.inbound.completed}</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-red-100 text-center h-14 flex items-center justify-center font-semibold">
                      <div className="text-[12px] text-[#EF3A4D]">งานถูกดึง</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">{currentData.inbound.pulled}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Component 2 - งานที่ต้อง Follow */}
          <div className="flex-[3] flex flex-col bg-white border-r border-[#e8edf3] pr-4">
            <h2 className="text-[18px] font-bold text-[#4F79F6] mb-5 text-center flex items-center justify-center gap-2">
              <div className="relative rounded-full p-1">
                {/* <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12,6 12,12 16,14"></polyline>
                </svg> */}
              </div>
              งาน Follow/Refer/Return ที่ต้องทำ
            </h2>

            <div className="rounded-lg flex-1 flex flex-col gap-2 mt-2">
              {/* Follow Up Hot Leads */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-[100px]">

                <div className="flex flex-1 p-3 gap-2 items-stretch">

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ต้องทำ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">15</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">15</div>
                    </div>
                  </div>

                   <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-[#FEEBED] text-center flex items-center justify-center h-[40px]">
                      <div className="text-[12px] text-[#EF3A4D] text-center font-semibold">
                        <div>งาน Follow</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">2</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-[#FEEBED] text-center flex items-center justify-center h-[40px]">
                      <div className="text-[12px] text-[#EF3A4D] text-center font-semibold">
                        <div>งาน Refer/Return</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">2</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Refer Return */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-[100px]">
                <div className="flex flex-1 p-3 gap-2 items-stretch">
                   <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ต้องทำ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">8</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">8</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-[#FEEBED] text-center flex items-center justify-center h-[40px]">
                      <div className="text-[12px] text-[#EF3A4D] text-center font-semibold">
                        <div>งาน Follow</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">1</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-[#FEEBED] text-center flex items-center justify-center h-[40px]">
                      <div className="text-[12px] text-red-600 text-center font-semibold">
                        <div>งาน Refer/Return</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">2</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quality Check */}
              <div className="flex bg-[#F6F9FE] rounded-2xl h-[100px]">
                <div className="flex flex-1 p-3 gap-2 items-stretch">
                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ต้องทำ</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">5</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-3 bg-[#E9EFFD] text-center h-14 flex items-center justify-center">
                      <div className="text-[12px] text-[#404954] font-semibold">งานที่ทำแล้ว</div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#4F79F6] text-[18px]">5</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-[#FEEBED] text-center flex items-center justify-center h-[40px]">
                      <div className="text-[12px] text-[#EF3A4D] text-center font-semibold">
                        <div>งาน Follow</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">1</div>
                    </div>
                  </div>

                  <div className="flex-1 p-0 flex flex-col rounded-xl overflow-hidden border-1 border-[#e8edf3]">
                    <div className="p-1 bg-[#FEEBED] text-center flex items-center justify-center h-[40px]">
                      <div className="text-[12px] text-[#EF3A4D] text-center font-semibold">
                        <div>งาน Refer/Return</div>
                        <div>(เกิน SLA)</div>
                      </div>
                    </div>
                    <div className="bg-white text-center flex items-center justify-center h-full">
                      <div className="font-bold text-[#EF3A4D] text-[18px]">2</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Component 3 - สรุปงานทั้งหมด */}
          <div className="flex-[1] flex flex-col bg-white rounded-lg">
            <h2 className="text-[18px] font-bold text-[#4F79F6] mb-5 text-center">
              งานทั้งหมดที่ทำวันนี้
            </h2>
            
            <div className="rounded-lg flex-1 flex flex-col gap-8">
              {/* งานใหม่ */}
              <div className="bg-white rounded-2xl border-1 border-[#e8edf3] mt-5 h-[76px]">
                <div className="flex flex-col justify-center items-center p-4 h-[76px]">
                  <div className="text-center ">
                    <div className="font-bold text-[#4F79F6] text-2xl ">{currentData.totalNew}</div>
                  </div>
                </div>
              </div>

              {/* งาน Follow */}
              <div className=" bg-white rounded-2xl border-1 border-[#e8edf3] h-[76px]">
                <div className="flex flex-col justify-center items-center p-4 w-full h-[76px]">
                  <div className="text-center">
                    <div className="font-bold text-[#4F79F6] text-2xl">{currentData.totalFollow}</div>
                  </div>
                </div>
              </div>

              {/* งานรวม */}
              <div className="bg-white rounded-2xl border-1 border-[#e8edf3] h-[76px]">
                <div className="flex flex-col justify-center items-center p-4 w-full h-[76px]">
                  <div className="text-center">
                    <div className="font-bold text-[#4F79F6] text-2xl">{currentData.totalAll}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Combined Graph and Lead Dashboard in one container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-3">
        {/* Combined Container for GraphDashboard and LeadDashboard */}
        <div className="bg-white rounded-lg p-3 h-[760px] border-1 border-[#e8edf3] mb-4 lg:col-span-2">
          <div className="flex flex-col lg:flex-row gap-4 h-full">
            {/* Left side - GraphDashboard with responsive width */}
            <div className="flex-1 min-w-[300px] max-w-[600px] lg:max-w-none">
              <GraphDashboard />
            </div>
            
            {/* Vertical divider */}
            <div className="hidden lg:block w-px bg-gray-200 self-stretch"></div>
            
            {/* Right side - LeadDashboard with responsive width */}
            <div className="flex-1 min-w-[250px] max-w-[500px] lg:max-w-none">
              <LeadDashboard />
            </div>
          </div>
        </div>

        {/* CallDashboard with responsive width */}
        <div className="bg-white rounded-lg h-[760px] border-1 border-[#e8edf3] mb-4 lg:col-span-1 min-w-[200px]">
          <CallDashboard />
        </div>
      </div>
      <div></div>
      <ChatMessage 
        message="Chat Center" 
        isExpanded={expanded}
        onExpand={() => setExpanded(!expanded)}
        onMinimize={() => setExpanded(false)}
      />
    </div>
  );
};
export default AgentDashboard;