"use client";
import React, { useState, useRef, useEffect } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface ThaiDatePickerProps {
  startValue: string;
  endValue: string;
  onStartChange: (date: string) => void;
  onEndChange: (date: string) => void;
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  placeholder?: {
    start?: string;
    end?: string;
  };
  labels?: {
    start?: string;
    end?: string;
  };
  className?: string;
}

const ThaiDatePicker: React.FC<ThaiDatePickerProps> = ({
  startValue,
  endValue,
  onStartChange,
  onEndChange,
  dateRange,
  onDateRangeChange,
  placeholder = {
    start: "เลือกวันที่เริ่มต้น",
    end: "เลือกวันที่สิ้นสุด",
  },
  labels = {
    start: "ตั้งแต่",
    end: "ถึง",
  },
  className = "",
}) => {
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
    "มกราคม",
    "กุมภาพันธ์",
    "มีนาคม",
    "เมษายน",
    "พฤษภาคม",
    "มิถุนายน",
    "กรกฎาคม",
    "สิงหาคม",
    "กันยายน",
    "ตุลาคม",
    "พฤศจิกายน",
    "ธันวาคม",
  ];

  const thaiDays = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsSelectingRange(false);
        setHoveredDate(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update selectedRange when dateRange prop changes
  useEffect(() => {
    setSelectedRange(dateRange);
  }, [dateRange]);

  const formatThaiDate = (date: Date): string => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear() + 543;
    return `${day}/${month}/${year}`;
  };

  const parseThaiDate = (dateStr: string): Date | null => {
    const parts = dateStr.split("/");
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
    if (selectedRange.start && date.getTime() === selectedRange.start.getTime())
      return true;
    if (selectedRange.end && date.getTime() === selectedRange.end.getTime())
      return true;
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

        const finalRange =
          start <= end ? { start, end } : { start: end, end: start };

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
        isCurrentMonth: false,
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        date: new Date(year, month, day),
        isCurrentMonth: true,
      });
    }

    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false,
      });
    }

    return days;
  };

  const navigateMonth = (direction: "prev" | "next", isLeft: boolean) => {
    if (isLeft) {
      setLeftMonth((prev) => {
        const newMonth = new Date(prev);
        if (direction === "prev") {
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
      setRightMonth((prev) => {
        const newMonth = new Date(prev);
        if (direction === "prev") {
          newMonth.setMonth(prev.getMonth() - 1);
        } else {
          newMonth.setMonth(prev.getMonth() + 1);
        }
        if (newMonth <= leftMonth) {
          const newLeft = new Date(newMonth);
          newLeft.setMonth(newMonth.getMonth() - 1);
          setLeftMonth(newLeft);
        }
        return newMonth;
      });
    }
  };

  const setPresetRange = (type: "today" | "1week" | "1month" | "4months") => {
    const today = new Date();
    let start: Date;
    const end: Date = new Date(today);

    switch (type) {
      case "today":
        start = new Date(today);
        break;
      case "1week":
        start = new Date(today);
        start.setDate(today.getDate() - 6);
        break;
      case "1month":
        start = new Date(today);
        start.setMonth(today.getMonth() - 1);
        break;
      case "4months":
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
        <div className="flex items-center justify-between p-3 border-b border-[#e8edf3]">
          <button
            onClick={() => navigateMonth("prev", isLeft)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="text-center">
            <div className="font-semibold text-sm text-black">
              {thaiMonths[currentMonth.getMonth()]}{" "}
              {currentMonth.getFullYear() + 543}
            </div>
          </div>

          <button
            onClick={() => navigateMonth("next", isLeft)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-1 p-2 bg-white">
          {thaiDays.map((day, index) => (
            <div
              key={day}
              className={`text-center text-xs font-medium py-1 ${
                index === 0 || index === 6 ? "text-red-500" : "text-gray-600"
              }`}
            >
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
                  ${
                    !isCurrentMonth
                      ? "text-black hover:text-white"
                      : "text-black hover:text-white"
                  }
                  ${
                    isDisabled
                      ? "text-gray-300 cursor-not-allowed"
                      : "hover:bg-[#4F6BF6] cursor-pointer"
                  }
                  ${isSelected ? "bg-[#4F6BF6] text-white font-semibold" : ""}
                  ${isInRange && !isSelected ? "bg-[#4F6BF6] text-white" : ""}
                  ${
                    isToday && !isSelected
                      ? "bg-[#4F6BF6] text-white font-semibold"
                      : ""
                  }
                  ${
                    (isSunday || isSaturday) &&
                    isCurrentMonth &&
                    !isSelected &&
                    !isToday
                      ? "text-gray-300"
                      : ""
                  }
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
    <div className={`relative flex gap-4 ${className}`} ref={pickerRef}>
      {/* Start Date Input */}
      <div className="relative flex-1">
        <div className="flex flex-col gap-1">
          {/* เปลี่ยนจาก max-w-sm เป็น w-full */}
          <div className="input-floating w-full">
            <input
              type="text"
              value={startValue}
              placeholder={placeholder.start}
              readOnly
              onClick={() => setIsOpen(true)}
              className="w-full text-[#1B222B] px-3 py-2 border border-gray-300 rounded-md bg-white text-sm cursor-pointer hover:bg-gray-100 transition-colors"
            />
            <Image
              src="/datepicker.svg"
              alt="Calendar"
              width={16}
              height={16}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#1B222B] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* End Date Input */}
      <div className="relative flex-1">
        <div className="flex flex-col gap-1">
          {/* <span className="text-sm text-gray-600">{labels.end}</span> */}
          <div className="relative">
            <input
              type="text"
              value={endValue}
              placeholder={placeholder.end}
              readOnly
              onClick={() => setIsOpen(!isOpen)}
              className="w-full text-[#1B222B] px-3 py-2 border border-gray-300 rounded-md bg-white text-sm cursor-pointer hover:bg-gray-100 transition-colors"
            />
            <Image
              src="/datepicker.svg"
              alt="Calendar"
              width={16}
              height={16}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#1B222B] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Calendar Popup */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-full min-w-[830px]">
          <div className="flex">
            {/* Left Panel - Dual Calendar */}
            <div className="flex-1">
              <div className="flex">
                {renderCalendar(leftMonth, true)}
                <div className="w-px bg-gray-200"></div>
                {renderCalendar(rightMonth, false)}
              </div>
            </div>

            {/* Right Panel - Quick Select */}
            <div className="w-48 border-l border-gray-200 p-4">
              <div className="space-y-2">
                <button
                  onClick={() => setPresetRange("today")}
                  className="w-full text-[#808A99] font-bold text-left px-3 py-2 text-sm rounded  hover:text-[#4F79F6] transition-colors"
                >
                  วันนี้
                </button>
                <button
                  onClick={() => setPresetRange("1week")}
                  className="w-full text-[#808A99] font-bold text-left px-3 py-2 text-sm rounded  hover:text-[#4F79F6] transition-colors"
                >
                  7 วันที่ผ่านมา
                </button>
                <button
                  onClick={() => setPresetRange("1month")}
                  className="w-full text-[#808A99] font-bold text-left px-3 py-2 text-sm rounded  hover:text-[#4F79F6] transition-colors"
                >
                  1 เดือนที่ผ่านมา
                </button>
                <button
                  onClick={() => setPresetRange("4months")}
                  className="w-full text-[#808A99] font-bold text-left px-3 py-2 text-sm rounded  hover:text-[#4F79F6] transition-colors"
                >
                  4 เดือนที่ผ่านมา
                </button>
              </div>

              {/* Selection Info */}
              {/* <div className="mt-4 pt-4 border-t border-gray-200">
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
                    <span className="text-[#1B222B]">กรุณาเลือกวันสิ้นสุด</span>
                  </div>
                ) : (
                  <div className="text-xs text-gray-400 p-2">
                    ยังไม่ได้เลือกช่วงเวลา
                  </div>
                )}
              </div> */}
            </div>
          </div>

          {/* Footer buttons */}
          <div className="flex justify-end gap-2 p-3 border-t border-[#e8edf3] bg-white">
            <button
              onClick={cancelSelection}
              className="px-6 py-1.5 text-sm font-bold rounded-lg text-[#4F79F6] border border-[#4F79F6] transition-colors"
            >
              ยกเลิก
            </button>
            <button
              onClick={confirmSelection}
              disabled={!selectedRange.start || !selectedRange.end}
              className="px-6 py-1.5 font-bold rounded-lg text-sm bg-[#4F79F6] text-white disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              ยืนยัน
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default ThaiDatePicker;
