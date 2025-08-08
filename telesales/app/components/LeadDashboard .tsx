'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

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

interface DateRange {
  start: Date | null;
  end: Date | null;
}

const ThaiDatePicker: React.FC<{
  startValue: string;
  endValue: string;
  onStartChange: (date: string) => void;
  onEndChange: (date: string) => void;
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
}> = ({ startValue, endValue, onStartChange, onEndChange, dateRange, onDateRangeChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [leftMonth, setLeftMonth] = useState(new Date());
  const [rightMonth, setRightMonth] = useState(() => {
    const next = new Date();
    next.setMonth(next.getMonth() + 1);
    return next;
  });
  const [selectedRange, setSelectedRange] = useState<DateRange>(dateRange);
  const [isSelectingRange, setIsSelectingRange] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  const thaiMonths = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const thaiDays = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsSelectingRange(false);
        setHoveredDate(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatThaiDate = (date: Date): string => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear() + 543;
    return `${day}/${month}/${year}`;
  };

  const parseThaiDate = (dateStr: string): Date | null => {
    const parts = dateStr.split('/');
    if (parts.length !== 3) return null;
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1;
    const year = parseInt(parts[2]) - 543;
    return new Date(year, month, day);
  };

  const isDateDisabled = (date: Date): boolean => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    return date > today;
  };

  const isDateInRange = (date: Date): boolean => {
    if (!selectedRange.start || !selectedRange.end) {
      // Show preview range while hovering
      if (selectedRange.start && hoveredDate && isSelectingRange) {
        const start = selectedRange.start;
        const end = hoveredDate;
        const actualStart = start <= end ? start : end;
        const actualEnd = start <= end ? end : start;
        return date >= actualStart && date <= actualEnd;
      }
      return false;
    }
    return date >= selectedRange.start && date <= selectedRange.end;
  };

  const isDateSelected = (date: Date): boolean => {
    if (selectedRange.start && date.getTime() === selectedRange.start.getTime()) return true;
    if (selectedRange.end && date.getTime() === selectedRange.end.getTime()) return true;
    return false;
  };

  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return;

    if (!isSelectingRange) {
      setSelectedRange({ start: date, end: null });
      setIsSelectingRange(true);
    } else {
      if (selectedRange.start) {
        const start = selectedRange.start;
        const end = date;
        
        const finalRange = start <= end 
          ? { start, end }
          : { start: end, end: start };
        
        setSelectedRange(finalRange);
        setIsSelectingRange(false);
        setHoveredDate(null);
      }
    }
  };

  const handleDateHover = (date: Date) => {
    if (isSelectingRange && selectedRange.start) {
      setHoveredDate(date);
    }
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = prevMonth.getDate() - i;
      days.push({
        date: new Date(prevMonth.getFullYear(), prevMonth.getMonth(), day),
        isCurrentMonth: false
      });
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        date: new Date(year, month, day),
        isCurrentMonth: true
      });
    }
    
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false
      });
    }
    
    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next', isLeft: boolean) => {
    if (isLeft) {
      setLeftMonth(prev => {
        const newMonth = new Date(prev);
        if (direction === 'prev') {
          newMonth.setMonth(prev.getMonth() - 1);
        } else {
          newMonth.setMonth(prev.getMonth() + 1);
        }
        // Ensure right month is always after left month
        if (newMonth >= rightMonth) {
          const newRight = new Date(newMonth);
          newRight.setMonth(newMonth.getMonth() + 1);
          setRightMonth(newRight);
        }
        return newMonth;
      });
    } else {
      setRightMonth(prev => {
        const newMonth = new Date(prev);
        if (direction === 'prev') {
          newMonth.setMonth(prev.getMonth() - 1);
        } else {
          newMonth.setMonth(prev.getMonth() + 1);
        }
        // Ensure left month is always before right month
        if (newMonth <= leftMonth) {
          const newLeft = new Date(newMonth);
          newLeft.setMonth(newMonth.getMonth() - 1);
          setLeftMonth(newLeft);
        }
        return newMonth;
      });
    }
  };

  const setPresetRange = (type: 'today' | '1week' | '1month' | '4months') => {
    const today = new Date();
    let start: Date;
    const end: Date = new Date(today);

    switch (type) {
      case 'today':
        start = new Date(today);
        break;
      case '1week':
        start = new Date(today);
        start.setDate(today.getDate() - 6);
        break;
      case '1month':
        start = new Date(today);
        start.setMonth(today.getMonth() - 1);
        break;
      case '4months':
        start = new Date(today);
        start.setMonth(today.getMonth() - 4);
        break;
      default:
        return;
    }

    const finalRange = { start, end };
    setSelectedRange(finalRange);
    setIsSelectingRange(false);
    setHoveredDate(null);
  };

  const confirmSelection = () => {
    if (selectedRange.start && selectedRange.end) {
      onDateRangeChange(selectedRange);
      onStartChange(formatThaiDate(selectedRange.start));
      onEndChange(formatThaiDate(selectedRange.end));
      setIsOpen(false);
      setIsSelectingRange(false);
      setHoveredDate(null);
    }
  };

  const cancelSelection = () => {
    setSelectedRange(dateRange);
    setIsSelectingRange(false);
    setHoveredDate(null);
    setIsOpen(false);
  };

  const renderCalendar = (currentMonth: Date, isLeft: boolean) => {
    const days = getDaysInMonth(currentMonth);

    return (
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b">
          <button
            onClick={() => navigateMonth('prev', isLeft)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronLeft size={18} />
          </button>
          
          <div className="text-center">
            <div className="font-semibold text-sm">
              {thaiMonths[currentMonth.getMonth()]} {currentMonth.getFullYear() + 543}
            </div>
          </div>
          
          <button
            onClick={() => navigateMonth('next', isLeft)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-1 p-2 bg-gray-50">
          {thaiDays.map((day, index) => (
            <div key={day} className={`text-center text-xs font-medium py-1 ${index === 0 || index === 6 ? 'text-red-500' : 'text-gray-600'}`}>
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1 p-2">
          {days.map((dayInfo, index) => {
            const { date, isCurrentMonth } = dayInfo;
            const isDisabled = isDateDisabled(date);
            const isSelected = isDateSelected(date);
            const isInRange = isDateInRange(date);
            const isToday = date.toDateString() === new Date().toDateString();
            const isSunday = index % 7 === 0;
            const isSaturday = index % 7 === 6;

            return (
              <button
                key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`}
                onClick={() => handleDateClick(date)}
                onMouseEnter={() => handleDateHover(date)}
                disabled={isDisabled}
                className={`
                  relative h-7 text-xs rounded transition-colors
                  ${!isCurrentMonth ? 'text-gray-300' : ''}
                  ${isDisabled ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-blue-100 cursor-pointer'}
                  ${isSelected ? 'bg-blue-500 text-white font-semibold' : ''}
                  ${isInRange && !isSelected ? 'bg-blue-100 text-blue-700' : ''}
                  ${isToday && !isSelected ? 'bg-blue-500 text-white font-semibold' : ''}
                  ${(isSunday || isSaturday) && isCurrentMonth && !isSelected && !isToday ? 'text-red-500' : ''}
                `}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex gap-4" ref={pickerRef}>
      {/* Start Date Input */}
      <div className="relative flex-1">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-gray-600">ตั้งแต่</span>
          <div className="relative">
            <input
              type="text"
              value={startValue}
              placeholder="เลือกวันที่เริ่มต้น"
              readOnly
              onClick={() => setIsOpen(!isOpen)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm cursor-pointer hover:bg-gray-100 transition-colors"
            />
            <Calendar 
              size={16} 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" 
            />
          </div>
        </div>
      </div>

      {/* End Date Input */}
      <div className="relative flex-1">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-gray-600">ถึง</span>
          <div className="relative">
            <input
              type="text"
              value={endValue}
              placeholder="เลือกวันที่สิ้นสุด"
              readOnly
              onClick={() => setIsOpen(!isOpen)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm cursor-pointer hover:bg-gray-100 transition-colors"
            />
            <Calendar 
              size={16} 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" 
            />
          </div>
        </div>
      </div>

      {/* Calendar Popup */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-full min-w-[900px]">
          <div className="flex">
            {/* Left Panel - Quick Select */}
            <div className="w-48 border-r border-gray-200 p-4">
              <h4 className="font-semibold text-sm mb-3 text-gray-700">เลือกช่วงเวลา</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setPresetRange('today')}
                  className="w-full text-left px-3 py-2 text-sm rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  วันนี้
                </button>
                <button
                  onClick={() => setPresetRange('1week')}
                  className="w-full text-left px-3 py-2 text-sm rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  1 สัปดาห์ย้อนหลัง
                </button>
                <button
                  onClick={() => setPresetRange('1month')}
                  className="w-full text-left px-3 py-2 text-sm rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  1 เดือนย้อนหลัง
                </button>
                <button
                  onClick={() => setPresetRange('4months')}
                  className="w-full text-left px-3 py-2 text-sm rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  4 เดือนย้อนหลัง
                </button>
              </div>
              
              {/* Selection Info */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-600 mb-2">ช่วงที่เลือก:</div>
                {selectedRange.start && selectedRange.end ? (
                  <div className="text-xs bg-green-50 text-green-700 p-2 rounded">
                    {formatThaiDate(selectedRange.start)}
                    <br />
                    ถึง {formatThaiDate(selectedRange.end)}
                  </div>
                ) : isSelectingRange && selectedRange.start ? (
                  <div className="text-xs bg-blue-50 text-blue-700 p-2 rounded">
                    เริ่มต้น: {formatThaiDate(selectedRange.start)}
                    <br />
                    <span className="text-gray-500">กรุณาเลือกวันสิ้นสุด</span>
                  </div>
                ) : (
                  <div className="text-xs text-gray-400 p-2">
                    ยังไม่ได้เลือกช่วงเวลา
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel - Dual Calendar */}
            <div className="flex-1">
              <div className="flex">
                {renderCalendar(leftMonth, true)}
                <div className="w-px bg-gray-200"></div>
                {renderCalendar(rightMonth, false)}
              </div>

              {/* Footer buttons */}
              <div className="flex justify-end gap-2 p-3 border-t bg-gray-50">
                <button
                  onClick={cancelSelection}
                  className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={confirmSelection}
                  disabled={!selectedRange.start || !selectedRange.end}
                  className="px-4 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  ยืนยัน
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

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
<div className="max-w-6xl mx-auto bg-white font-sans rounded-lg">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 p-4 w-full mt-2">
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
        <div className="grid grid-cols-3 gap-8 h-full min-h-[480px] bg-[#F6F9FE] rounded-md p-3">
          
          {/* Section 1: Labels */}
          <div className="flex flex-col gap-6 h-full">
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

          {/* Section 2: งานของฉัน - Large Containers */}
          <div className="flex flex-col gap-6 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">งานของฉัน</h3>
            
            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.new}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.cancelDelete}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.followReturn}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.referPending.count}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <div className="text-xs text-gray-400">{formatNumber(leadData.referPending.amount)} บาท</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{leadData.bookCompleted.count}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <div className="text-xs text-gray-400">{formatNumber(leadData.bookCompleted.amount)} บาท</div>
              </div>
            </div>
          </div>

          {/* Section 3: ค่าเฉลี่ยทีม - Large Containers */}
          <div className="flex flex-col gap-6 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">ค่าเฉลี่ยทีม</h3>
            
            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.new}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.cancelDelete}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.followReturn}</div>
                <div className="text-sm text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-500 mb-1">{goalData.referPending}</div>
                <div className="text-sm text-gray-500 mb-1">รายการ</div>
                <div className="text-xs text-gray-400">12,257,304 บาท</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 flex justify-center items-center h-30 resize">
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