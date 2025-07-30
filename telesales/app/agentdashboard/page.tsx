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

const AgentWorkspace = () => {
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
    // {
    //   type: 'Inbound Lead',
    //   subtitle: '',
    //   icon: <MessageCircle className="w-5 h-5" />,
    //   total: 80,
    //   processed: 80,
    //   remaining: 80,
    //   leadSla: 0,
    //   followRefer: 1,
    //   followReferRemaining: 0,
    //   followSla: 10,
    //   referReturnSla: 3,
    //   bgColor: 'bg-purple-50',
    //   iconColor: 'text-purple-600'
    // }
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
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}

      <div className="bg-white rounded-lg shadow-sm p-6">
        {/* Lead Cards */}
        <div className="grid grid-cols-1 ">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              งานของวันนี้และงานที่ทำไม่เสร็จ
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedTab("งานวันนี้")}
                className={`px-4 py-2 rounded-lg font-medium ${
                  selectedTab === "งานวันนี้"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-black border"
                }`}
              >
                งานวันนี้
              </button>
              <button
                onClick={() => setSelectedTab("งานพรุ่งนี้")}
                className={`px-4 py-2 rounded-lg font-medium ${
                  selectedTab === "งานพรุ่งนี้"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-black border"
                }`}
              >
                งานพรุ่งนี้
              </button>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          {/* Component 1 - 40% */}
          <div className="flex-[3] bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-blue-800 mb-4 text-center flex items-center justify-center gap-2">
              {/* ใช้ Badge icon จาก Lucide React */}
              <div className="relative bg-blue-600 rounded-full p-1">
                <Star className="w-6 h-6 text-white" />
                <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
                  {/* NEW */}
                </span>
              </div>
              งานใหม่ที่ได้รับวันนี้
            </h2>
            
            <div className="rounded-lg">
              {/* Header Section */}
              <div className="flex bg-blue-50 rounded-2xl">
                {/* Left Side - Icon and Title */}
                <div className="flex justify-center items-center px-4 py-4 w-42">
                  <div className="flex flex-col items-center gap-3 p-4 ">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Flame className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm">Hot Lead</h3>
                    </div>
                  </div>
                </div>

                {/* Right Side - Data Columns */}
                <div className="flex flex-1 p-3 gap-2">
                  {/* งานที่ต้องทำ - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>

                  {/* งานที่ทำแล้ว - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ทำแล้ว</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">24</div>
                    </div>
                  </div>

                  {/* Lead ใส (เกิน SLA) - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-600">Lead ไหล</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">1</div>
                    </div>
                  </div>
              </div>

              </div>
              {/* Header Section */}
              <div className="flex bg-blue-50 mt-2 rounded-2xl">
                {/* Left Side - Icon and Title */}
                <div className="flex justify-center items-center px-4 py-4 w-42">
                  <div className="flex flex-col items-center gap-3 p-4 ">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <ArrowUpRight className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm">Outbound Lead</h3>
                    </div>
                  </div>
                </div>

                {/* Right Side - Data Columns */}
                <div className="flex flex-1 p-3 gap-2 ">
                  {/* งานที่ต้องทำ - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>

                  {/* งานที่ทำแล้ว - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ทำแล้ว</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">24</div>
                    </div>
                  </div>

                  {/* Lead ใส (เกิน SLA) - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-600">งานที่ถูกดึง</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">1</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Header Section */}
              <div className="flex bg-blue-50 mt-2 rounded-2xl">
                {/* Left Side - Icon and Title */}
                <div className="flex justify-center items-center px-4 py-4 w-42">
                  <div className="flex flex-col items-center gap-3 p-4 ">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <ArrowDownLeft className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm">Inbound Lead</h3>
                    </div>
                  </div>
                </div>


                {/* Right Side - Data Columns */}
                <div className="flex flex-1 p-3 gap-2">
                  {/* งานที่ต้องทำ - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>

                  {/* งานที่ทำแล้ว - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ทำแล้ว</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">24</div>
                    </div>
                  </div>

                  {/* Lead ใส (เกิน SLA) - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-600">งานที่ถูกดึง</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">1</div>
                    </div>
                  </div>
                </div>
              </div>
                      
                    </div>
                  </div>

          {/* Component 2 - 40% */}
          <div className="flex-[3] bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-blue-800 mb-4 text-center">
              งาน Follow/Refer/Return ที่ต้องทำ
            </h2>
            
            <div className="rounded-lg">
              {/* Header Section */}
              <div className="flex bg-blue-50 rounded-2xl">


                {/* Right Side - Data Columns */}
                <div className="flex flex-1 p-3 gap-2">
                <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>
                  {/* งานที่ต้องทำ - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>

                  {/* งานที่ทำแล้ว - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-800">งาน Follow</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">24</div>
                    </div>
                  </div>

                  {/* Lead ใส (เกิน SLA) - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-600">งาน Refer</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">1</div>
                    </div>
                  </div>
              </div>
              </div>

              {/* Header Section */}
              <div className="flex bg-blue-50 mt-2 rounded-2xl">
                {/* Left Side - Icon and Title */}
                

                {/* Right Side - Data Columns */}
                <div className="flex flex-1 p-3 gap-2">
                <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>
                  {/* งานที่ต้องทำ - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>

                  {/* งานที่ทำแล้ว - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-800">งาน Follow</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">24</div>
                    </div>
                  </div>

                  {/* Lead ใส (เกิน SLA) - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-600">Lead ใส</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">1</div>
                    </div>
                  </div>
              </div>
              </div>

              {/* Header Section */}
              <div className="flex bg-blue-50 mt-2 rounded-2xl">
                {/* Left Side - Icon and Title */}


                {/* Right Side - Data Columns */}
                <div className="flex flex-1 p-3 gap-2">
                <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>
                  {/* งานที่ต้องทำ - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-blue-100 text-center">
                      <div className="text-sm text-black">งานที่ต้องทำ</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-blue-800">25</div>
                    </div>
                  </div>

                  {/* งานที่ทำแล้ว - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-800">งาน Follow</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">24</div>
                    </div>
                  </div>

                  {/* Lead ใส (เกิน SLA) - แบ่งสีพื้นหลัง */}
                  <div className="flex-1 p-0 flex flex-col rounded-2xl overflow-hidden">
                    {/* ส่วนหัวเรื่อง */}
                    <div className="p-4 bg-red-100 text-center">
                      <div className="text-sm text-red-600">Lead ใส</div>
                    </div>
                    {/* ส่วนตัวเลข */}
                    <div className="p-4 bg-white text-center flex-1 flex items-center justify-center">
                      <div className="text-3xl font-bold text-red-800">1</div>
                    </div>
                  </div>
              </div>
              </div>
                    </div>
                  </div>


          {/* Component 3 - 20% */}
            <div className="flex-[1] bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                งานทั้งหมดที่ทำวันนี้
              </h2>
              <div className="flex flex-col gap-6">
                {/* กล่องที่ 1 */}
                <div className="shadow-sm rounded-2xl p-4 h-33">
                  <div className="bg-white rounded-2xl p-6 text-center h-full flex items-center justify-center">
                    <div className="text-3xl font-bold text-blue-800">25</div>
                  </div>
                </div>
                
                {/* กล่องที่ 2 */}
                <div className="shadow-sm rounded-2xl p-4 h-33">
                <div className="bg-white rounded-2xl p-6 text-center h-full flex items-center justify-center">
                    <div className="text-3xl font-bold text-blue-800">42</div>
                  </div>
                </div>
                
                {/* กล่องที่ 3 */}
                <div className="shadow-sm rounded-2xl p-4 h-33">
                <div className="bg-white rounded-2xl p-6 text-center h-full flex items-center justify-center">
                    <div className="text-3xl font-bold text-blue-800">18</div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>

      {/* Bottom Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Revenue Progress */}
        <div className="bg-white rounded-lg ">
            <GraphDashboard 
            actualAmount={1500000}
            targetAmount={2000000}
            monthlyExpense={50000}
            quarterlyData={{
              labels: ['ม.ค.', 'ก.พ.', 'มี.ค.'],
              amounts: [2000000, 3000000, 3500000],
              intensive: [10, 15, 20]
            }}
          />
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg">
          <LeadDashboard />
        </div>

          {/* Activity Summary */}
          <div className="bg-white  shadow-sm rounded-lg">
          <CallDashboard />
          </div>    
      </div>
    </div>
  );
};

export default AgentWorkspace;
