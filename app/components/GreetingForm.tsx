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
      text: ["เงินติดล้อ สวัสดีค่ะ เรียนสายคุณ", "ดิฉัน/กระผม", "ติดต่อจากเงินติดล้อ สำนักงานใหญ่ และ บอกจุดประสงค์ในการโทรหาลูกค้า พร้อมสอบถามว่าใช่ลูกค้าพูดสายหรือไม่"] ,
      badges: [customer.name, "พูดสายหรือไม่"],
      unHappy: "!! สามารถ Follow upในกรณีที่เจ้าของเบอร์ไม่อยู่ หรือ Cancel Opp ในกรณีที่ไม่เจอเจ้าของเบอร์ !!",
    },
    {
      id: 2,
      text: ["ลูกค้าสะดวกคุยสายหรือไม่"],
      unHappy: "!! สามารถ Follow upในกรณีที่ลูกค้าไม่สะดวกคุย หรือ Cancel Opp ในกรณีที่ลูกค้าไม่ให้ติดต่อ !!",
    },
    {
      id: 3,
      text: ["คุณลูกค้าสมัครเข้ามาผ่านช่องทาง", "/ แคมเปญ", "/ คอนเทนต์", "ใช่หรือไม่"],
      badges: ["Digital", "website | motorcycle | loan"],
      unHappy: "!! สามารถ Cancel Opp นี้ได้ !!",
    },
    {
      id: 4,
      text: ["ขออนุญาตบันทึกเสียงสนทนานะคะ/ครับ"],
      unHappy: "!! ต้อง Cancel Opp นี้ !!",
    }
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
        <div className="px-2 py-4 space-y-2">
          {scriptItems.map((item, key) => (
            <div key={item.id} className="relative">
              {/* Script Item */}
              <div className="grid grid-flow-col">
                {/* Text Content */}
                <div className="row-span-2">
                  <div className="flex-1 relative">
                    <p className="text-gray-700 leading-5">
                    <span className="text-red-500  leading-5">*</span>
                      {item.id}.
                      {item.text.map((str, index) => (
                        <React.Fragment key={index}>
                          {str}
                          { item.badges && item.badges[index] ?
                          <span  className="inline-flex font-bold items-center ml-2 mr-2 px-2 py-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap" >{item.badges[index]}</span>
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
                    className={`px-4 py-2 font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ (item.result === undefined || item.result === false) ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    ใช่
                  </button>
                  <button
                    onClick={() => handleResponse('no', item.id, key)}
                    className={`m-1 px-4 py-2 font-bold border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ (item.result !== undefined && item.result === false) ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ไม่
                  </button>
                </div>
                
              </div>
              <div className="grid grid-flow-col mt-5">
                  { item.result === false ?
                    <span className="text-center rounded px-3 text-orange-600 bg-yellow-100" >{ item.unHappy }</span>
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