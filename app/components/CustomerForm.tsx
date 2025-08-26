'use client';
import React, { useState } from 'react';

interface CustomerFormProps {
  className?: string;
}

const CustomerForm: React.FC<CustomerFormProps> = ({ className = '' }) => {
  const [phoneConfirmed, setPhoneConfirmed] = useState<boolean | null>(null);
  const [age, setAge] = useState<string>('');
  const [occupation, setOccupation] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const occupationOptions = [
    'พนักงานบริษัทเอกชน',
    'ข้าราชการ',
    'พนักงานรัฐวิสาหกิจ',
    'ธุรกิจส่วนตัว',
    'เกษตรกร',
    'นักเรียน/นักศึกษา',
    'อื่นๆ'
  ];

  return (
    <div className={`bg-white shadow-sm border border-gray-100 rounded-lg ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-blue-50 rounded-t-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg
              className={`w-4 h-4 transform transition-transform ${
                isExpanded ? 'rotate-0' : '-rotate-90'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <h2 className="text-lg font-bold text-gray-700">ข้อมูลลูกค้า</h2>
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Question 22 - Name Confirmation */}
          <div className="relative">
            <div className="flex items-start gap-1">
              <span className="text-red-500 text-sm">*</span>
              <span className="text-gray-700 text-sm">22.</span>
              <span className="text-gray-700 text-sm flex-1">
                ขอทวนชื่อ-นามสกุลของลูกค้าค่ะ/ครับ ชื่อคุณ . . นะคะ/ครับ
              </span>
            </div>
            <div className="absolute top-0 right-0 bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded-full">
              ชุดดข้อพง การตอบ
            </div>
          </div>

          {/* Question 23 - Phone Number Confirmation */}
          <div className="relative">
            <div className="flex items-start gap-1 mb-2">
              <span className="text-red-500 text-sm">*</span>
              <span className="text-gray-700 text-sm">23.</span>
              <span className="text-gray-700 text-sm flex-1">
                ขอทวนเบอร์โทรของลูกค้าว่าลงท้ายด้วย หรือไม่คะ/ครับ
              </span>
            </div>
            <div className="flex gap-2 ml-6">
              <button
                onClick={() => setPhoneConfirmed(true)}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                  phoneConfirmed === true
                    ? 'bg-blue-600 text-white border border-blue-600'
                    : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'
                }`}
              >
                ใช่
              </button>
              <button
                onClick={() => setPhoneConfirmed(false)}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                  phoneConfirmed === false
                    ? 'bg-red-500 text-white border border-red-500'
                    : 'bg-white text-red-500 border border-red-500 hover:bg-red-50'
                }`}
              >
                ไม่
              </button>
            </div>
            <div className="absolute top-0 right-0 bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded-full">
              ข้อมูล
            </div>
          </div>

          {/* Question 24 - Age */}
          <div className="flex items-start gap-1">
            <span className="text-red-500 text-sm">*</span>
            <span className="text-gray-700 text-sm">24.</span>
            <span className="text-gray-700 text-sm flex-1">
              ขอทราบอายุของลูกค้าค่ะ/ครับ
            </span>
            <div className="ml-auto">
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="27"
                className="w-32 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
                max="120"
              />
            </div>
          </div>

          {/* Question 25 - Occupation */}
          <div className="flex items-start gap-1">
            <span className="text-red-500 text-sm">*</span>
            <span className="text-gray-700 text-sm">25.</span>
            <span className="text-gray-700 text-sm flex-1">
              อาชีพของลูกค้าคืออะไรคะ/ครับ
            </span>
            <div className="ml-auto">
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-52 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">พนักงานบริษัทเอกชน</option>
                {occupationOptions.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerForm;