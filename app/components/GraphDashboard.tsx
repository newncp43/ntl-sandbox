/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface GraphDashboardProps {
  actualAmount?: number;
  targetAmount?: number;
  monthlyExpense?: number;
  quarterlyData?: {
    labels: string[];
    amounts: number[];
    targets?: number[];
    intensive: number[];
  };
  dateRange?: string;
  quarterlyDateRange?: string;
}

const GraphDashboard: React.FC<GraphDashboardProps> = ({
  actualAmount = 1500000.00,
  targetAmount = 2000000.00,
  monthlyExpense = 50000,
  quarterlyData = {
    labels: ["เม.ย", "พ.ค", "มิ.ย"],
    amounts: [1500000, 2300000, 3000000],
    targets: [2000000, 2500000, 3200000],
    intensive: [20000, 30000, 45000],
  },
  dateRange = "01/04/2568- 30/04/2568",
  quarterlyDateRange = "01/04/2568 - 31/06/2568",
}) => {
  const progressPercentage = (actualAmount / targetAmount) * 100;

  const formatNumber = (num: number) => {
  return num.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

  const chartData = quarterlyData.labels.map((label, index) => ({
    name: label,
    เป้าหมาย:
      quarterlyData.targets && quarterlyData.targets[index]
        ? quarterlyData.targets[index]
        : 0,
    ยอดที่ทำได้จริง: quarterlyData.amounts[index],
    ค่าคอมมิชชั่น: quarterlyData.intensive[index],
    originalAmount: quarterlyData.amounts[index],
    originalTarget:
      quarterlyData.targets && quarterlyData.targets[index]
        ? quarterlyData.targets[index]
        : 0,
  }));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-medium">{`เดือน: ${label}`}</p>
          {payload.map((entry: any, index: number) => {
            let color = "#000";
            if (entry.dataKey === "เป้าหมาย") color = "#4F79F6";
            if (entry.dataKey === "ยอดที่ทำได้จริง") color = "#2563eb";
            if (entry.dataKey === "ค่าคอมมิชชั่น") color = "#f97316";

            return (
              <p key={index} style={{ color }}>
                {`${entry.dataKey}: ${formatNumber(entry.value)}`}
              </p>
            );
          })}
        </div>
      );
    }
  return null;
};


  return (
    <div className="max-w-4xl mx-auto bg-white ">
      {/* Monthly Summary Section */}
      <div className="bg-[#F6F9FE] rounded-lg  p-3 mb-4">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-[14px] font-bold text-[#4F79F6]">
            ยอดของฉัน ณ เดือนนี้
          </h2>
          <span className="text-[#00BC4E] text-[14px] font-bold bg-[#E5F5ED] rounded-full p-0.5 py-0 px-2">
            {quarterlyDateRange}
          </span>
        </div>
        <hr className="border-[#d5d9dd]" />
        {/* Progress Bar */}
        <div className="mt-2">
          <div className="flex items-center justify-between">
            {/* Left side - Actual amount */}
            <div className="text-left flex-shrink-0">
              <span className="text-[#404954] font-bold text-[14px]">ยอดที่ทำได้จริง</span>
              <div className="text-[14px] font-bold text-[#404954]">
                {formatNumber(actualAmount)}
              </div>
            </div>

            {/* Center - Progress bar */}
            <div className="flex-1 px-3 relative group">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-[#4F79F6] h-3 rounded-full relative"
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                >
                  <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                    <div className="w-6 h-6 bg-white border-4 border-[#4F79F6] rounded-full"></div>
                  </div>
                  {/* Percentage Label pointing to progress end - only show on hover */}
                  <div className="absolute right-0 -top-12 transform translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="bg-[#4F79F6] text-white px-3 py-1 rounded-full text-sm font-medium relative">
                      {Math.round(progressPercentage)}%
                      {/* Arrow pointing down to progress bar */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2">
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#4F79F6]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Target amount */}
            <div className="text-right flex-shrink-0">
              <span className="text-[#00BC4E] font-bold text-[14px]">เป้าหมาย</span>
              <div className="text-[14px] font-bold text-[#00BC4E]">
                {formatNumber(targetAmount)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Expense Section */}
      <div className="bg-[#F6F9FE] rounded-lg  p-3 mb-4">
        <div className="flex justify-between items-center">
          <h2 className="text-[14px] font-bold text-[#4F79F6]">
            รายได้ของฉัน ณ เดือนนี้
          </h2>
          <span className="text-[#00BC4E] text-[14px]  font-bold bg-[#E5F5ED] rounded-full p-0.5 py-0 px-2">
            {quarterlyDateRange}
          </span>
        </div>
        <hr className="border-[#d5d9dd] mt-1" />
        <div className="text-center mt-3">
          <div className="text-2xl font-bold text-gray-800 mb-3">
            {formatNumber(monthlyExpense)}
          </div>
          <button className="bg-[#4F79F6] text-white font-bold py-3 px-8 rounded-lg w-full max-w-xs">
            รายละเอียด
          </button>
        </div>
      </div>

      {/* Quarterly Chart Section */}
      <div className="bg-[#F6F9FE] rounded-lg  p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-[14px] font-bold text-[#4F79F6]">
            รายได้ของฉัน 3 เดือนย้อนหลัง
          </h2>
          <span className="text-[#00BC4E] text-[14px] font-bold bg-[#E5F5ED] rounded-full p-0.5 py-0 px-2">
            {quarterlyDateRange}
          </span>
        </div>
        <hr className="border-[#d5d9dd] mt-1" />
        <div className=" border-2 border-[#4F79F6] rounded-lg p-3 mt-3">
          {/* Chart Legend */}
          <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
            <div>
              <div className="font-medium">จำนวนเงิน</div>
              <div>(บาท)</div>
            </div>
            <div className="text-right">
              <div className="font-medium">ค่าคอมมิชชั่น</div>
              <div>(บาท)</div>
            </div>
          </div>

          {/* Chart */}
          <div className="h-66.5">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 20,
                  left: 20,
                  bottom: 10,
                }}
                barCategoryGap="30%"
                maxBarSize={40}
              >
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E9EFFD" />
                    <stop offset="100%" stopColor="#A2ADFA" />
                  </linearGradient>
                  <linearGradient
                    id="rightBarGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#4F79F6" />
                    <stop offset="100%" stopColor="#264BE6" />
                  </linearGradient>
                </defs>
                {/* <CartesianGrid strokeDasharray="3 3" stroke="#000000" /> */}
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={(props) => (
                    <g>
                      <rect
                        x={props.x - 16}
                        y={props.y} // ขยับ bg ลงตาม text
                        width={32}
                        height={24}
                        fill="#FFF7E6"
                        rx={6}
                      />
                      <text
                        x={props.x}
                        y={props.y}
                        textAnchor="middle"
                        fontSize={14}
                        fontWeight="bold"
                        fill="#FD8800"
                        dy={14}
                      >
                        {props.payload.value}
                      </text>
                    </g>
                  )}
                />
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#1B222B" }}
                  domain={[0, 3500000]}
                  tickFormatter={(value) => value.toLocaleString("th-TH")}
                  ticks={[
                    0, 500000, 1000000, 1500000, 2000000, 2500000, 3000000,
                    3500000,
                  ]}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#1B222B" }}
                  domain={[0, 70000]}
                  tickFormatter={(value) => value.toLocaleString("th-TH")}
                  ticks={[0, 10000, 20000, 30000, 40000, 50000, 60000, 70000]}
                />

                {/* Reference lines for corresponding pairs */}
                <ReferenceLine
                  y={500000}
                  yAxisId="left"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={1000000}
                  yAxisId="left"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={1500000}
                  yAxisId="left"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={2000000}
                  yAxisId="left"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={2500000}
                  yAxisId="left"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={3000000}
                  yAxisId="left"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={3500000}
                  yAxisId="left"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />

                <ReferenceLine
                  y={10000}
                  yAxisId="right"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={20000}
                  yAxisId="right"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={30000}
                  yAxisId="right"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={40000}
                  yAxisId="right"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={50000}
                  yAxisId="right"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={60000}
                  yAxisId="right"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />
                <ReferenceLine
                  y={70000}
                  yAxisId="right"
                  stroke="#EAECEE"
                  strokeDasharray="2 2"
                />

                <Tooltip content={<CustomTooltip />} />
                <Bar
                  yAxisId="left"
                  dataKey="เป้าหมาย"
                  fill="url(#barGradient)"
                  radius={[4, 4, 0, 0]}
                  barSize={25}
                />
                <Bar
                  yAxisId="left"
                  dataKey="ยอดที่ทำได้จริง"
                  fill="#4F79F6"
                  radius={[4, 4, 0, 0]}
                  barSize={25}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="ค่าคอมมิชชั่น"
                  stroke="#f97316"
                  strokeWidth={3}
                  dot={{ fill: "#f97316", strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, fill: "#f97316" }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          {/* Chart Legend */}
          <div className="flex justify-center items-center mt-4 space-x-6 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-gradient-to-b from-[#E9EFFD] to-[#A2ADFA] rounded mr-2"></div>
              <span className="text-[#1B222B] text-[10px]">เป้าหมาย</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-600 rounded mr-2"></div>
              <span className="text-[#1B222B] text-[10px]">
                ยอดที่ทำได้จริง
              </span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-orange-500 rounded mr-2"></div>
              <span className="text-[#1B222B] text-[10px]">ค่าคอมมิชชั่น</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphDashboard;