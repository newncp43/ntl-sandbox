'use client';
import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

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
  actualAmount = 1500000,
  targetAmount = 2000000,
  monthlyExpense = 50000,
  quarterlyData = {
    labels: ['เม.ย', 'พ.ค', 'มิ.ย'],
    amounts: [1500000, 2300000, 3000000],
    targets: [2000000, 2500000, 3200000],
    intensive: [20000, 30000, 45000]
  },
  dateRange = '01/04/2568- 30/04/2568',
  quarterlyDateRange = '01/04/2568 - 31/06/2568'
}) => {
  // Calculate progress percentage
  const progressPercentage = (actualAmount / targetAmount) * 100;
  
  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString('th-TH', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };

  // Prepare chart data
  const chartData = quarterlyData.labels.map((label, index) => ({
    name: label,
    เป้าหมาย: (quarterlyData.targets && quarterlyData.targets[index]) ? quarterlyData.targets[index] / 1000000 : 0,
    ยอดที่ทำได้จริง: quarterlyData.amounts[index] / 1000000, // Convert to millions
    ค่าคอมมิชชั่น: quarterlyData.intensive[index],
    originalAmount: quarterlyData.amounts[index],
    originalTarget: (quarterlyData.targets && quarterlyData.targets[index]) ? quarterlyData.targets[index] : 0
  }));

  // Custom tooltip
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-medium">{`เดือน: ${label}`}</p>
          <p className="text-blue-300">{`เป้าหมาย: ${formatNumber(payload[0].payload.originalTarget)}`}</p>
          <p className="text-blue-600">{`ยอดที่ทำได้จริง: ${formatNumber(payload[0].payload.originalAmount)}`}</p>
          <p className="text-orange-500">{`ค่าคอมมิชชั่น: ${formatNumber(payload[2].value)}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto bg-gray-50 font-sans">
      {/* Monthly Summary Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-blue-600">ยอดขององค์ ณ เดือนนี้</h2>
          <span className="text-green-600 font-medium">{dateRange}</span>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <div className="text-left">
              <span className="text-gray-600 text-sm">Actual</span>
              <div className="text-lg font-bold text-gray-800">
                {formatNumber(actualAmount)}
              </div>
            </div>
            <div className="text-right">
              <span className="text-gray-600 text-sm">Target</span>
              <div className="text-lg font-bold text-green-600">
                {formatNumber(targetAmount)}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-500 h-3 rounded-full relative"
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                  <div className="w-6 h-6 bg-white border-4 border-blue-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Expense Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-blue-600">รายได้ของค์ ณ เดือนนี้</h2>
          <span className="text-green-600 font-medium">{dateRange}</span>
        </div>
        
        <div className="text-center mb-4">
          <div className="text-2xl font-bold text-gray-800 mb-4">
            {formatNumber(monthlyExpense)}
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-lg w-full max-w-xs">
            รายละเอียด
          </button>
        </div>
      </div>

      {/* Quarterly Chart Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-blue-600">รายได้ของค์ 3 เดือนย้อนหลัง</h2>
          <span className="text-green-600 font-medium">{quarterlyDateRange}</span>
        </div>
        
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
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
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 60,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 14, fill: '#64748b' }}
                />
                <YAxis 
                  yAxisId="left"
                  orientation="left"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  domain={[0, 4]}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  domain={[0, 50000]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  yAxisId="left"
                  dataKey="เป้าหมาย" 
                  fill="#93c5fd"
                  radius={[4, 4, 0, 0]}
                  barSize={30}
                />
                <Bar 
                  yAxisId="left"
                  dataKey="ยอดที่ทำได้จริง" 
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  barSize={30}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="ค่าคอมมิชชั่น" 
                  stroke="#f97316"
                  strokeWidth={3}
                  dot={{ fill: '#f97316', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, fill: '#f97316' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          
          {/* Chart Legend */}
          <div className="flex justify-center items-center mt-4 space-x-6 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-300 rounded mr-2"></div>
              <span>เป้าหมาย</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-600 rounded mr-2"></div>
              <span>ยอดที่ทำได้จริง</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-2 bg-orange-500 rounded mr-2"></div>
              <span>ค่าคอมมิชชั่น</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphDashboard;