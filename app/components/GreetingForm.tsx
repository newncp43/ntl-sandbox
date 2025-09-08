'use client';
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ScriptItem {
  id: number;
  text: string[];
  badges?: string[];
  result?: boolean;
  unHappy?: string;
}

interface CustomerData {
    leadId: string;
    oppId: string;
    name: string;
    type: string;
    prefix: string;
    phone: string;
    address: string;
    occupation: string;
    facebook: string;
    line: string;
    bucket: string;
    pdpaConsent: boolean;
  }

interface CustomerInfo {
    customer: CustomerData;
}
const GreetingsScript: React.FC<CustomerInfo> = ({ customer }) => {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const [scriptItems, setItems] = useState<ScriptItem[]>([
    {
      id: 1,
      text: ["ลูกค้าสะดวกคุยสายหรือไม่"] ,
      badges: [],
      unHappy: "สามารถกดปุ่ม “ติดตาม” ในกรณีที่ลูกค้าไม่สะดวกคุย (ขอทราบวันเวลาที่ลูกค้าสะดวกให้ติดต่อกลับค่ะ) หรือกดปุ่ม “ยกเลิกงาน” ในกรณีที่ลูกค้าไม่ต้องการให้ติดต่อ",
    },
    {
      id: 2,
      text: ["ขออนุญาตบันทึกเสียงสนทนานะคะ/ครับ"],
      unHappy: "ต้องกดปุ่ม \"ยกเลิกงาน\" ",
    },
    // {
    //   id: 3,
    //   text: ["คุณลูกค้าสมัครเข้ามาผ่านช่องทาง", "/ แคมเปญ", "/ คอนเทนต์", "ใช่หรือไม่"],
    //   badges: ["Digital", "website | motorcycle | loan"],
    //   unHappy: "!! สามารถ Cancel Opp นี้ได้ !!",
    // },
    // {
    //   id: 4,
    //   text: ["ขออนุญาตบันทึกเสียงสนทนานะคะ/ครับ"],
    //   unHappy: "!! ต้อง Cancel Opp นี้ !!",
    // }
  ]);


  const toggleExpanded = (id: number) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleResponse = (response: 'yes' | 'no', itemId: number, key: number) => {
    console.log(`Item ${itemId} response: ${response} key: ${key}`);
    // Handle response logic here
    scriptItems[key].result = response === 'yes' ? true : false;
    setItems([...scriptItems])
  };
  return (
    <div className="max-w-[2000px] mx-auto">
      {/* Main Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-50 px-4 py-3 flex items-center justify-between">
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
        <div className="px-6 py-6 space-y-4">
          {scriptItems.map((item, key) => (
            <div key={item.id} className="relative">
              {/* Script Item */}
              <div className="grid grid-flow-col items-center">
                {/* Text Content */}
                <div className="row-span-2">
                  <div className="flex-1">
                    <p className="text-gray-700 leading-5 text-sm">
                      {item.id}.
                      {item.text.map((str, index) => (
                        <React.Fragment key={index}>
                          {str}
                          { item.badges && item.badges[index] ?
                          <span  className="inline-flex font-bold items-center text-sm ml-2 mr-2 px-2 py-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap" >{item.badges[index]}</span>
                          : ''}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>

                {/* Answer Buttons */}
                <div className="row-span-2 text-right">
                  <button
                    onClick={() => handleResponse('yes', item.id, key)}
                    className={`px-4 py-2 font-bold text-sm border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-sm ${ (item.result === undefined || item.result === false) ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                  สะดวก
                  </button>
                  <button
                    onClick={() => handleResponse('no', item.id, key)}
                    className={`m-1 px-4 py-2 font-bold text-sm border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] text-sm ${ (item.result !== undefined && item.result === false) ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ไม่สะดวก
                  </button>
                </div>
                
              </div>
              <div className="grid grid-flow-col">
                  { item.result === false ?
                    <span className="text-center text-sm rounded px-3 text-neutral-400 bg-yellow-50 mt-5" >{ item.unHappy }</span>
                  : ''}
                </div>
            </div>
                
          ))}
        </div>
      </div>
    </div>

    
  );
};

export default GreetingsScript;