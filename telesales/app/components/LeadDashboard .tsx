'use client';
import React,{useState} from 'react';
import { Calendar } from 'lucide-react';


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

  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  const handleSearch = () => {
    console.log('Searching from:', startDate, 'to:', endDate);
    // Add your search logic here
  };

  return (
    <div className="max-w-4xl mx-auto bg-white font-sans rounded-lg shadow-sm">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 p-4 w-full">
        <div className="text-blue-600 text-lg font-medium">
          งานของฉันที่ได้รับ : {formatNumber(totalItems)} รายการ
        </div>
        
        {/* Date Range */}
        <div className="flex items-center gap-4 w-full">
          <div className="flex flex-col gap-1 flex-1">
            <span className="text-sm text-gray-600">ตั้งแต่</span>
            <div className="relative">
              <input 
                type="date" 
                value={startDate.split('/').reverse().join('-')}
                onChange={(e) => {
                  const date = new Date(e.target.value);
                  const thaiDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear() + 543}`;
                  setStartDate(thaiDate);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm appearance-none"
              />
              <Calendar size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          
          <div className="flex flex-col gap-1 flex-1">
            <span className="text-sm text-gray-600">ถึง</span>
            <div className="relative">
              <input 
                type="date" 
                value={endDate.split('/').reverse().join('-')}
                onChange={(e) => {
                  const date = new Date(e.target.value);
                  const thaiDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear() + 543}`;
                  setEndDate(thaiDate);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm appearance-none"
              />
              <Calendar size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          
          <button 
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors mt-6"
          >
            ค้นหา
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="flex-1 w-full px-6 pb-6">
        <div className="grid grid-cols-2 gap-6 h-full min-h-[480px]">
          {/* Left Column - งานของฉัน */}
          <div className="flex flex-col gap-6 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">งานของฉัน</h3>
            
            {/* New */}
            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <span className="font-medium">New :</span>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{leadData.new}</div>
                <div className="text-xs text-gray-500">รายการ</div>
              </div>
            </div>

            {/* Cancel/Delete */}
            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <span className="font-medium text-sm">Cancel/Delete<br/>(ไม่คำขอ) :</span>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{leadData.cancelDelete}</div>
                <div className="text-xs text-gray-500">รายการ</div>
              </div>
            </div>

            {/* Follow/Return */}
            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <span className="font-medium text-sm">Follow/<br/>Return :</span>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{leadData.followReturn}</div>
                <div className="text-xs text-gray-500">รายการ</div>
              </div>
            </div>

            {/* Refer/Pending */}
            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <span className="font-medium text-sm">Refer/<br/>Pending<br/>(CCS) :</span>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{leadData.referPending.count}</div>
                <div className="text-xs text-gray-500">รายการ</div>
                <div className="text-xs text-gray-400 mt-1">{formatNumber(leadData.referPending.amount)} บาท</div>
              </div>
            </div>

            {/* Book/Completed */}
            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <span className="font-medium text-sm">Book/<br/>Completed :</span>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{leadData.bookCompleted.count}</div>
                <div className="text-xs text-gray-500">รายการ</div>
                <div className="text-xs text-gray-400 mt-1">{formatNumber(leadData.bookCompleted.amount)} บาท</div>
              </div>
            </div>
          </div>

          {/* Right Column - เป้าหมายทีม */}
          <div className="flex flex-col gap-6 h-full">
            <h3 className="text-center font-medium text-gray-800 mb-2">ค่าเฉลี่ยทีม</h3>
            
            {/* Goal items */}
            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <div className="text-xs text-gray-600 mb-1">GL เจษฎากรรศ์ (แมน)</div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-500">{goalData.new}</div>
                <div className="text-xs text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <div className="text-xs text-gray-600 mb-1">GL เจษฎากรรศ์ (แมน)</div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-500">{goalData.cancelDelete}</div>
                <div className="text-xs text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <div className="text-xs text-gray-600 mb-1">GL เจษฎากรรศ์ (แมน)</div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-500">{goalData.followReturn}</div>
                <div className="text-xs text-gray-500">รายการ</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <div className="text-xs text-gray-600 mb-1">GL เจษฎากรรศ์ (แมน)</div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-500">{goalData.referPending}</div>
                <div className="text-xs text-gray-500">รายการ</div>
                <div className="text-xs text-gray-400 mt-1">12,257,304 บาท</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center h-30">
              <div className="text-xs text-gray-600 mb-1">GL เจษฎากรรศ์ (แมน)</div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-500">{goalData.bookCompleted}</div>
                <div className="text-xs text-gray-500">รายการ</div>
                <div className="text-xs text-gray-400 mt-1">12,257,304 บาท</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDashboard;