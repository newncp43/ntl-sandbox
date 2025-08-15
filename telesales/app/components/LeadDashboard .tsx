'use client';
import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import ThaiDatePicker from '../components/ThaiDatePicker';

// ใช้ DateRange แบบเดียวกับ ThaiDatePicker
interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface LeadData {
  new: number;
  cancelDelete: number;
  followReturn: number;
  referPending: {
    count: number;
    amount: number;
  };
  bookCompleted: {
    count: number;
    amount: number;
  };
}

interface GoalData {
  new: number;
  cancelDelete: number;
  followReturn: number;
  referPending: number;
  bookCompleted: number;
}

interface LeadDashboardProps {
  dateFrom?: string;
  dateTo?: string;
  totalItems?: number;
  leadData?: LeadData;
  goalData?: GoalData;
}

const LeadDashboard: React.FC<LeadDashboardProps> = ({
  dateFrom = "01/02/2568",
  dateTo = "20/02/2568",
  totalItems = 1000,
  leadData = {
    new: 180,
    cancelDelete: 50,
    followReturn: 300,
    referPending: { count: 100, amount: 12257304 },
    bookCompleted: { count: 50, amount: 12257304 }
  },
  goalData = {
    new: 100,
    cancelDelete: 80,
    followReturn: 300,
    referPending: 60,
    bookCompleted: 80
  }
}) => {
  const [startDate, setStartDate] = useState(dateFrom);
  const [endDate, setEndDate] = useState(dateTo);
  const [dateRange, setDateRange] = useState<DateRange>({
    start: parseThaiDate(dateFrom),
    end: parseThaiDate(dateTo)
  });

  function parseThaiDate(dateStr: string): Date | null {
    const parts = dateStr.split('/');
    if (parts.length !== 3) return null;
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1;
    const year = parseInt(parts[2]) - 543;
    return new Date(year, month, day);
  }

  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  const handleDateRangeChange = (range: DateRange) => {
    setDateRange(range);
  };

  const handleSearch = () => {
    console.log('Searching from:', startDate, 'to:', endDate);
    // Add your search logic here
  };

  return (
    <div className="max-w-6xl mx-auto bg-white font-sans rounded-lg shadow-md">
      {/* Header */}
      <div className="flex flex-col items-start gap-4 p-6 w-full">
        <div className="text-blue-600 text-lg font-medium ">
          งานของฉันที่ได้รับ : {formatNumber(totalItems)} รายการ
        </div>
        
        {/* Date Range */}
        <div className="flex items-end gap-4 w-full relative">
          <ThaiDatePicker
            startValue={startDate}
            endValue={endDate}
            onStartChange={setStartDate}
            onEndChange={setEndDate}
            dateRange={dateRange}
            onDateRangeChange={handleDateRangeChange}
          />
          
          <button 
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            ค้นหา
          </button>
        </div>
      </div>

      {/* Main Layout - 3 Sections */}
      <div className="flex-1 w-full px-6 pb-6 mt-6 ">
        <div className="grid grid-cols-3 gap-3 h-full min-h-[480px] bg-[#F6F9FE] rounded-md p-6">
          {/* Section 1: Labels */}
          <div className="flex flex-col gap-6 h-full ">
            <h3 className="text-center font-medium text-gray-800 mb-2">รายการ</h3>
            <div className="flex items-center justify-center h-30">
              <span className="font-medium text-sm text-center">New :</span>
            </div>
            <div className="flex items-center justify-center h-30">
              <span className="font-medium text-sm text-center">Cancel/Delete<br/>(ไม่คำขอ) :</span>
            </div>
            <div className="flex items-center justify-center h-30">
              <span className="font-medium text-sm text-center">Follow/<br/>Return :</span>
            </div>
            <div className="flex items-center justify-center h-30">
              <span className="font-medium text-sm text-center">Refer/<br/>Pending<br/>(CCS) :</span>
            </div>
            <div className="flex items-center justify-center h-30">
              <span className="font-medium text-sm text-center">Book/<br/>Completed :</span>
            </div>
          </div>

          {/* Section 2: งานของฉัน */}
          <div className="flex flex-col gap-6 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">งานของฉัน</h3>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.new}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.cancelDelete}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.followReturn}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.referPending.count}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <div className="text-xs text-gray-400">{formatNumber(leadData.referPending.amount)} บาท</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.bookCompleted.count}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <div className="text-xs text-gray-400">{formatNumber(leadData.bookCompleted.amount)} บาท</div>
              </div>
            </div>
          </div>

          {/* Section 3: ค่าเฉลี่ยทีม */}
          <div className="flex flex-col gap-6 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">ค่าเฉลี่ยทีม</h3>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.new}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.cancelDelete}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.followReturn}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.referPending}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <div className="text-xs text-gray-400">12,257,304 บาท</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.bookCompleted}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <div className="text-xs text-gray-400">12,257,304 บาท</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDashboard;
