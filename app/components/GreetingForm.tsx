'use client';
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ScriptItem {
  id: number;
  text: string;
  badges?: string[];
}

const GreetingsScript: React.FC = () => {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const scriptItems: ScriptItem[] = [
    {
      id: 1,
      text: "เงินติดล้อ สวัสดีค่ะ เรียนสายคุณ ชยุตพงษ์ กาญจนา ดิฉัน/กระผม Marisa Sannarong ติดต่อจากเงินติดล้อ สำนักงานใหญ่ และ บอกจุดประสงค์ในการโทรหาลูกค้า พร้อมสอบถามว่าใช่ลูกค้าพูดสายหรือไม่",
      badges: ["บอกจุดประสงค์", "พูดสายหรือไม่"]
    },
    {
      id: 2,
      text: "ลูกค้าสะดวกคุยสายหรือไม่"
    },
    {
      id: 3,
      text: "คุณลูกค้าสมัครเข้ามาผ่านช่องทาง  .              / แคมเปญ                                                 / คอนเทนต์                ใช่หรือไม่",
      badges: ["Digital", "แคมเปญ", "website | motorcycle | loan"]
    },
    {
      id: 4,
      text: "ขออนุญาตบันทึกเสียงสนทนานะคะ/ครับ"
    }
  ];

  const toggleExpanded = (id: number) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleResponse = (response: 'yes' | 'no', itemId: number) => {
    console.log(`Item ${itemId} response: ${response}`);
    // Handle response logic here
  };

  return (
    <div className="max-w-[2000px] mx-auto">
      {/* Main Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-50 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-6 h-4">
              <ChevronDown 
                className="w-4 h-4 text-gray-600 transform -rotate-90 cursor-pointer hover:text-gray-800 transition-colors" 
                onClick={() => toggleExpanded(0)}
              />
            </div>
            <h2 className="text-lg font-bold text-gray-700 ">
              Greetings
            </h2>
          </div>
        </div>

        {/* Script List */}
        <div className="px-6 py-4 space-y-2">
          {scriptItems.map((item) => (
            <div key={item.id} className="relative">
              {/* Script Item */}
              <div className="flex items-start gap-6 min-h-[36px] py-1">
                {/* Text Content */}
                <div className="flex-1 flex items-start gap-1 pt-1.5">
                  <span className="text-sm text-red-500  leading-5">
                    *
                  </span>
                  <span className="text-sm text-gray-700 leading-5">
                    {item.id}.
                  </span>
                  <div className="flex-1 relative">
                    <p className="text-sm text-gray-700 leading-5">
                      {item.text}
                    </p>
                    
                    {/* Badges */}
                    {/* {item.badges && (
                      <div className="absolute -top-1 left-0 flex flex-wrap gap-1 pointer-events-none">
                        {item.badges.map((badge, index) => (
                          <span 
                            key={index}
                            className="inline-flex items-center px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full font-['Noto_Sans_Thai'] whitespace-nowrap"
                            style={{
                              marginLeft: index === 0 ? '60px' : '0px',
                              marginTop: index > 0 ? '20px' : '0px'
                            }}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )} */}
                  </div>
                </div>

                {/* Answer Buttons */}
                <div className="flex items-center gap-2 flex-shrink-0 ml-10">
                  <button
                    onClick={() => handleResponse('yes', item.id)}
                    className="px-4 py-2 text-sm font-bold text-white bg-blue-500 border border-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-['Noto_Sans_Thai'] min-w-[84px]"
                  >
                    ใช่
                  </button>
                  <button
                    onClick={() => handleResponse('no', item.id)}
                    className="px-4 py-2 text-sm font-bold text-red-500 bg-white border border-red-500 rounded-lg hover:bg-red-50 transition-colors font-['Noto_Sans_Thai'] min-w-[84px]"
                  >
                    ไม่
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GreetingsScript;