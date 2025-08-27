'use client';
import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import ThaiDatePicker from '../components/ThaiDatePicker';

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
    referPending: { count: 100, amount: 0},
    bookCompleted: { count: 50, amount: 0}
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
  };

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-lg">
      {/* Header */}
      <div className="flex flex-col items-start gap-4 p-3 w-full">
        <div className="flex justify-between items-center w-full text-lg font-medium text-[#4F79F6]">
          <span className='font-bold'>งานของฉันที่ได้รับ</span>
          <span className='font-bold'>: {formatNumber(totalItems)} รายการ</span>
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
            className="px-4 py-2 bg-[#4F79F6] text-white rounded-md  transition-colors font-bold"
          >
            ค้นหา
          </button>
        </div>
      </div>

      {/* Main Layout - 3 Sections */}
      <div className="flex-1 w-full px-3 pb-5">
        <div className="grid grid-cols-3 gap-3 h-full min-h-[480px] bg-[#F6F9FE] rounded-md p-6">
          {/* Section 1: Labels */}
          <div className="flex flex-col gap-2 h-full ">
            <h3 className="text-center font-medium text-gray-800 mb-2">&nbsp;</h3>
            <div className="flex items-center justify-center h-31">
              <span className="font-medium text-sm text-center text-gray-800">New :</span>
            </div>
            <div className="flex items-center justify-center h-31">
              <span className="font-medium text-sm text-center text-gray-800">Cancel/Delete<br/>(ไม่คำขอ) :</span>
            </div>
            <div className="flex items-center justify-center h-31">
              <span className="font-medium text-sm text-center text-gray-800">Follow/<br/>Return :</span>
            </div>
            <div className="flex items-center justify-center h-31">
              <span className="font-medium text-sm text-center text-gray-800">Refer/<br/>Pending<br/>(CCS) :</span>
            </div>
            <div className="flex items-center justify-center h-31">
              <span className="font-medium text-sm text-center text-gray-800">Book/<br/>Completed :</span>
            </div>
          </div>

          {/* Section 2: งานของฉัน */}
          <div className="flex flex-col gap-2 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">งานของฉัน</h3>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3] border border-[#e8edf3]">
              <div className="text-center">
                <h3 className="text-center text-[10px] text-gray-800 mb-2">&nbsp;</h3>
                <div className="text-2xl font-bold text-[#4F79F6]">{leadData.new}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                <h3 className="text-center text-[10px] text-gray-800 mb-2">&nbsp;</h3>
                <div className="text-2xl font-bold text-[#4F79F6] ">{leadData.cancelDelete}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                <h3 className="text-center text-[10px] text-gray-800 mb-2">&nbsp;</h3>
                <div className="text-2xl font-bold text-[#4F79F6] ">{leadData.followReturn}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                <h3 className="text-center text-[10px] text-gray-800 mb-2">&nbsp;</h3>
                <div className="text-2xl font-bold text-[#4F79F6] ">{leadData.referPending.count}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <hr className="border-[#e8edf3] w-[100px] mx-auto" />
                <div className="text-xs text-gray-400 mt-1">{formatNumber(leadData.referPending.amount)} บาท</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                <h3 className="text-center text-[10px] text-gray-800 mb-2">&nbsp;</h3>
                <div className="text-2xl font-bold text-[#4F79F6] ">{leadData.bookCompleted.count}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <hr className="border-[#e8edf3] w-[100px] mx-auto" />
                <div className="text-xs text-gray-400 mt-1">{formatNumber(leadData.bookCompleted.amount)} บาท</div>
              </div>
            </div>
          </div>

          {/* Section 3: ค่าเฉลี่ยทีม */}
          <div className="flex flex-col gap-2 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">ค่าเฉลี่ยทีม</h3>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                 <div className="text-[10px] text-gray-500 mb-1 bg-[#F5F5F5] rounded-full w-[50px] mx-auto">JBJB</div>
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.new}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                 <div className="text-[10px] text-gray-500 mb-1 bg-[#F5F5F5] rounded-full w-[50px] mx-auto">JBJB</div>
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.cancelDelete}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                 <div className="text-[10px] text-gray-500 mb-1 bg-[#F5F5F5] rounded-full w-[50px] mx-auto">JBJB</div>
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.followReturn}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                 <div className="text-[10px] text-gray-500 mb-1 bg-[#F5F5F5] rounded-full w-[50px] mx-auto">JBJB</div>
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.referPending}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <hr className="border-[#e8edf3] w-[100px] mx-auto" />
                <div className="text-[12px] text-gray-400 mt-1">12,223,233 บาท</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex justify-center items-center h-31 resize border border-[#e8edf3]">
              <div className="text-center">
                <div className="text-[10px] text-gray-500 mb-1 bg-[#F5F5F5] rounded-full w-[50px] mx-auto">JBJB</div>
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.bookCompleted}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <hr className="border-[#e8edf3] w-[100px] mx-auto" />
                <div className="text-[12px] text-gray-400 mt-1">12,223,233 บาท</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LeadDashboard;
