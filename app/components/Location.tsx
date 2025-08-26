'use client';
import React, { useState } from 'react';


const Location = () => { 
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const locationDatas = [
    { id: 1, name: 'สาขาวารินชำราบ', star: 5, address: 'วารินชำราบ, 45 ถนนวารินฯพิบูลฯ, อำเภอวารินทร์ชำราบ, จังหวัดอุบลราชธานี 34190' },
    { id: 2, name: 'สาขาเจริญศรีอุบล', star: 5, address: '88, แสนสุข, 2, ตำบลแสนสุข, อำเภอวารินทร์ชำราบ, จังหวัดอุบลราชธานี 34190' },
    { id: 3, name: 'สาขาสถลมาร์ค', star: 5, address: 'วารินชำราบ, 452/3 ถนนสถลหมาก, ตำบลวารินทร์ชำราบ, อำเภอวารินทร์ชำราบ, จังหวัดอุบลราชธานี 34190' },
  ];
  return (
    <div className="max-w-[2000px] mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-t-lg">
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
            <h2 className="text-lg font-bold text-gray-700">สาขาใกล้คุณ</h2>
          </div>
        </div>
        {isExpanded && (
          <div className="p-6 space-y-6">
            {/* Question 21 - Name Confirmation */}
            <div className="grid grid-cols-1">
              <div className="col-1">
                <p className="text-gray-700">
                  <span className="text-red-500">*</span>
                  25. ที่อยู่ปัจจุบันของลูกค้าคือที่ไหนคะ/ครับ
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4">
              <div className="col-span-3 select-floating">
                  <input
                    type="text"
                    value=""
                    onChange={(e) =>  console.log()}
                    className="w-full px-3 py-2 mr-1 border border-gray-300 rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                <label className="select-floating-label" htmlFor="selectFloating">ค้นหาสาขาใกล้เคียง</label>
              </div>
              <div className="col-4">
                <button onClick={() => console.log()} className='w-full px-4 py-2 font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-white bg-blue-500'>
                  ค้นหา
                </button>
              </div>
              <div className="col-span-3 text-gray-500"> *ค้นหาสาขาโดยระบุตำแหน่งสถานที่ใกล้เคียง เช่น ชื่อเขต ชื่อถนน ชื่อตำบล ชื่อสถานที่ </div>
            </div>

            <div className="grid grid-cols-1 border-b-2 border-blue-500">
              <div className="col-1">
                <p className="font-bold">
                  ผลการค้นหา
                </p>
              </div>
            </div>
            <div>
              {locationDatas.map((lo) => (
                <div className="grid grid-cols-1 border border-gray-500 rounded-lg">
                  <div className="col-1">
                    <span className="text-red-500">*</span>
                    <span className="">{lo.name}</span>
                  </div>
                  <div className="col-2">
                    <p>{lo.name}</p>
                  </div>
                  <div className="col-3">
                  </div>
                  <div className="col-4">
                    <p className="text-gray-500">{lo.address}</p>
                  </div>
                </div>
              ))}
            </div>
            
          </div>

          
        )}
      </div>
    </div>
  );
}
export default Location;