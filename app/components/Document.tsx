'use client';
import React, { useState } from 'react';

interface Document {
  salesToolType: string,
  texts: string[];
}

const Docment: React.FC<Document> = ({ salesToolType, texts }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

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
            <h2 className="text-lg font-bold text-gray-700">เอกสารที่ต้องใช้</h2>
          </div>
        </div>


        {isExpanded && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1">
              {texts.map((txt, index) => (
                <div className="col-1 text-sm" key={index}>
                  {txt}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default Docment;
export type { Document };