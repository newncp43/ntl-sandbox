'use client';
import React, { useState } from 'react';
import { 
  FunnelIcon, 
  ArrowPathIcon, 
  PlusIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  NoSymbolIcon,
  FireIcon,
  PhoneIcon,
  UserIcon,
  XMarkIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import SearchFilters from '../components/SearchFilters';
import LeadModal from '../components/LeadModal';
import EmployeeModal from '../components/EmployeeModal'; // เพิ่ม import

interface Lead {
  id: string;
  slaTimer: string;
  slaStatus: 'hot' | 'normal' | 'cold';
  status: string;
  oppId: string;
  customerName: string;
  province: string;
  channel: string;
  assignedDate: string;
  followUpDate: string;
  ageFromModify: string;
}

interface LeadData {
  oppId: string;
  name: string;
  phone: string;
}

// เพิ่มชนิดสำหรับ lead ที่ส่งจาก LeadModal (match กับ components/LeadModal)
interface LeadResult {
  oppId: string;
  name: string;
  phone: string;
}

interface LeadListProps {
  className?: string;
}

function parseThaiDate(dateStr: string): Date | null {
  const parts = dateStr.split('/');
  if (parts.length !== 3) return null;
  const day = parseInt(parts[0]);
  const month = parseInt(parts[1]) - 1;
  const year = parseInt(parts[2]) - 543;
  return new Date(year, month, day);
}

function formatThaiDate(date: Date | null): string {
  if (!date) return '';
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear() + 543;
  return `${day}/${month}/${year}`;
}

const LeadList: React.FC<LeadListProps> = ({ className = '' }) => {
  const [sortField, setSortField] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [showModal, setShowModal] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false); // already in your code
  const [showEmployeeModal, setShowEmployeeModal] = useState(false); // เพิ่ม state สำหรับ EmployeeModal
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  
  // เปลี่ยนจาก showFilters เป็น showAdvancedFilters
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // เก็บ selected leads ที่มาจาก LeadModal
  const [selectedLeads, setSelectedLeads] = useState<LeadResult[]>([]);

  const leads: Lead[] = [
    {
      id: '1',
      slaTimer: '00:01',
      slaStatus: 'hot',
      status: 'ใหม่',
      oppId: 'OPPID1234567890123456',
      customerName: 'นายสมพร แสงสี',
      province: 'กรุงเทพ',
      channel: 'Digital',
      assignedDate: '03/02/2025 14.30',
      followUpDate: '18/03/2568 10.00',
      ageFromModify: '20 วัน'
    },
    {
      id: '2',
      slaTimer: '',
      slaStatus: 'normal',
      status: 'ติดต่อ',
      oppId: 'OPPID1234567890123456',
      customerName: 'นายสมพร แสงสี',
      province: 'รอนพร',
      channel: 'Partner',
      assignedDate: '03/02/2025 14.30',
      followUpDate: '18/03/2568 10.00',
      ageFromModify: '20 วัน'
    },
    {
      id: '3',
      slaTimer: '',
      slaStatus: 'cold',
      status: 'ยกเลิก',
      oppId: 'OPPID1234567890123456',
      customerName: 'นายสมพร แสงสี',
      province: 'รอนพร',
      channel: 'Digital',
      assignedDate: '05/02/2025 14.30',
      followUpDate: '15/03/2568 10.00',
      ageFromModify: '60 วัน'
    },
    {
      id: '4',
      slaTimer: '20:00',
      slaStatus: 'normal',
      status: 'ส่งมาด',
      oppId: 'OPPID1234567890123456',
      customerName: 'นางสาวบุษร ประหยัดดวง',
      province: 'รอนพร',
      channel: 'BAY',
      assignedDate: '07/02/2025 14.30',
      followUpDate: '22/03/2568 10.00',
      ageFromModify: '60 วัน'
    },
    {
      id: '5',
      slaTimer: '20:01',
      slaStatus: 'normal',
      status: 'ระหว่างดำเนินการ',
      oppId: 'OPPID1234567890123456',
      customerName: 'นางสาวธรรม สมบูรณ์',
      province: 'รอนพร',
      channel: 'Internal',
      assignedDate: '12/02/2025 14.30',
      followUpDate: '25/03/2568 10.00',
      ageFromModify: '60 วัน'
    },
    {
      id: '6',
      slaTimer: '30:00',
      slaStatus: 'hot',
      status: 'สร้างรายงานแล้ว',
      oppId: 'OPPID1234567890123456',
      customerName: 'นายสมพร แสงสี',
      province: 'กรุงเทพ',
      channel: 'TOPUP',
      assignedDate: '14/02/2025 14.30',
      followUpDate: '26/03/2568 10.00',
      ageFromModify: '60 วัน'
    },
    {
      id: '7',
      slaTimer: '00:00',
      slaStatus: 'hot',
      status: 'หมดอายุ',
      oppId: 'OPPID1234567890123456',
      customerName: 'นางสาววิมาน สุวรรณ',
      province: 'กรุงเทพ',
      channel: 'Partner',
      assignedDate: '17/02/2025 14.30',
      followUpDate: '28/03/2568 10.00',
      ageFromModify: '60 วัน'
    }
  ];

  const getSLAIcon = (slaStatus: string, slaTimer: string) => {
    if (!slaTimer) return <NoSymbolIcon className="w-4 h-4 text-gray-400" />;
    
    switch (slaStatus) {
      case 'hot':
        return <FireIcon className="w-4 h-4 text-red-500" />;
      case 'cold':
        return <NoSymbolIcon className="w-4 h-4 text-red-500" />;
      default:
        return <FireIcon className="w-4 h-4 text-orange-500" />;
    }
  };

  const getSLATimerColor = (slaStatus: string) => {
    switch (slaStatus) {
      case 'hot':
        return 'text-red-500';
      case 'cold':
        return 'text-red-500';
      default:
        return 'text-green-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ใหม่':
        return 'text-green-500';
      case 'ติดต่อ':
        return 'text-orange-500';
      case 'ยกเลิก':
        return 'text-red-500';
      default:
        return 'text-gray-700';
    }
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const renderSortIcon = (field: string) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? 
      <ArrowUpIcon className="w-4 h-4 ml-1" /> : 
      <ArrowDownIcon className="w-4 h-4 ml-1" />;
  };

  const handleAddLead = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  // Handle LeadModal functions
  const handleOpenLeadModal = () => {
    setShowLeadModal(true);
  };

  const handleCloseLeadModal = () => {
    setShowLeadModal(false);
  };

  // **ใหม่**: เมื่อ LeadModal กด "ถัดไป" จะเรียก handler นี้ (รับ selected leads)
  const handleLeadNext = (leads: LeadResult[]) => {
    // เก็บ selected leads ไว้ และเปิด EmployeeModal
    setSelectedLeads(leads);
    setShowLeadModal(false);
    setShowEmployeeModal(true);
    console.log('LeadModal -> selected leads:', leads);
  };

  // **ใหม่**: เมื่อ EmployeeModal กด "โอนงาน" จะเรียก handler นี้
  const handleTransfer = (employee: { id: string; firstName?: string; lastName?: string } | null) => {
    if (!employee) return;
    // TODO: เรียก API เพื่อทำการโอนจริง (payload: employee.id + selectedLeads)
    console.log('Transfer leads:', selectedLeads, 'to employee:', employee);

    // ปิด EmployeeModal หลังโอน
    setShowEmployeeModal(false);

    // (option) แสดง toast หรืออัพเดตตาราง
  };

  const handleLeadModalSubmit = (data: LeadData) => {
    console.log('Lead search data:', data);
    // Here you can add logic to search/filter leads based on the submitted data
    setShowLeadModal(false);
    // You might want to add API call here to search for leads
  };

  const handleViewDetail = () => {
    // Handle view detail action
    console.log('View detail clicked');
    setShowModal(false);
  };

  // Helper function to format date for input
  const formatDateForInput = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  // Helper function to get today's date
  const getTodayDate = (): string => {
    return formatDateForInput(new Date());
  };

  // Helper function to get date 7 days ago
  const getLastWeekDate = (): string => {
    const date = new Date();
    date.setDate(date.getDate() - 7);
    return formatDateForInput(date);
  };

  // Helper function to get date 30 days ago
  const getLastMonthDate = (): string => {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return formatDateForInput(date);
  };

  // Handle date validation and auto-adjustment
  const handleDateFromChange = (value: string) => {
    setDateFrom(value);
    
    // If "from" date is later than "to" date, adjust "to" date
    if (value && dateTo && new Date(value) > new Date(dateTo)) {
      setDateTo(value);
    }
  };

  const handleDateToChange = (value: string) => {
    setDateTo(value);
    
    // If "to" date is earlier than "from" date, adjust "from" date
    if (value && dateFrom && new Date(value) < new Date(dateFrom)) {
      setDateFrom(value);
    }
  };

  // Quick date range functions
  const setDateRangeToday = () => {
    const today = getTodayDate();
    setDateFrom(today);
    setDateTo(today);
  };

  const setDateRangeLastWeek = () => {
    setDateFrom(getLastWeekDate());
    setDateTo(getTodayDate());
  };

  const setDateRangeLastMonth = () => {
    setDateFrom(getLastMonthDate());
    setDateTo(getTodayDate());
  };

  const clearDateRange = () => {
    setDateFrom('');
    setDateTo('');
  };

  // Toggle filters function - เปลี่ยนชื่อและการทำงาน
  const toggleFilters = () => {
    setShowAdvancedFilters(!showAdvancedFilters);
  };

  return (
    <div className={`bg-white ${className}`}>
      {/* Breadcrumb */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>หน้าหลัก</span>
          <span>{'>'}</span>
          <span>Lead List</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex space-x-8">
            <button className="py-4 px-1 border-b-2 border-blue-500 text-blue-600 font-medium">
              ค้นหาข้อมูลปัจจุบัน
            </button>
            <button className="py-4 px-1 text-gray-500 hover:text-gray-700">
              ค้นหาข้อมูลย้อนหลัง
            </button>
          </div>
          <div className="flex items-center space-x-2">
             <button 
              onClick={toggleFilters}
              className="flex items-center px-4 py-2 border-none rounded-md hover:bg-gray-50 bg-[#E9EFFD] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <FunnelIcon className="w-6 h-6 mr-2 text-blue-500" />
              <span className="text-sm font-medium text-gray-700">
                {showAdvancedFilters}
              </span>
            </button>
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
              เคลียร์
            </button>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              ค้นหา
            </button>
          </div>
        </div>
      </div>

      {/* Filters Section - เปลี่ยนตรรกะการแสดงผล */}
      {showAdvancedFilters ? (
        /* Advanced Filters - SearchFilters Component */
        <div className="mb-0">
          <SearchFilters />
        </div>
      ) : (
        /* Default Filters */
        <div className="px-6 py-4  border-b border-gray-200">
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Opportunity ของวันที่ที่ Assign :
              </label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => handleDateFromChange(e.target.value)}
                max={getTodayDate()}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-end">
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ถึง
                </label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => handleDateToChange(e.target.value)}
                  min={dateFrom || undefined}
                  max={getTodayDate()}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Agent name
              </label>
              <input
                type="text"
                placeholder="ศุภรกิจ ประสานงาน"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Team
              </label>
              <input
                type="text"
                placeholder="GL เลขานุการ (แนบ)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>      
        </div>
      )}

      {/* Actions Bar */}
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold">รายการค้นหา</h2>
          <span className="text-sm text-gray-600">
            ผลการค้นหา <span className="font-semibold text-blue-600">112</span> รายการ
          </span>
          
        </div>
        <div className="flex items-center space-x-2">
          
          <button 
            onClick={handleAddLead}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <PlusIcon className="w-4 h-4 mr-2" />
            เพิ่ม Lead
          </button>
          <button 
            onClick={handleOpenLeadModal}
            className="p-2 text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 transition-colors"
          >
            <UserIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('sla')}>
                  SLA Timer
                  <div className="ml-2 flex items-center">
                    <ArrowUpIcon className="w-3 h-3 ml-1" />
                  </div>
                  {renderSortIcon('sla')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('status')}>
                  สถานะ
                  <ArrowDownIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('status')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('oppId')}>
                  OPP ID
                  <ArrowUpIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('oppId')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('customer')}>
                  ชื่อ-นามสกุล
                  <ArrowUpIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('customer')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('province')}>
                  ประเภท
                  <ArrowUpIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('province')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('channel')}>
                  ช่องทาง
                  <ArrowUpIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('channel')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('assigned')}>
                  Lead Assigned Date
                  <ArrowUpIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('assigned')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('followup')}>
                  Lead Follow Up Date
                  <ArrowUpIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('followup')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('province')}>
                  Aging from last Modify Date
                  <ArrowUpIcon className="w-3 h-3 ml-1" />
                  {renderSortIcon('province')}
                </div>
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                <span className="bg-gray-200 px-2 py-1 rounded">3/30</span>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('province')}>
                  Lead Expired Date
                  {renderSortIcon('province')}
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className={`text-sm font-medium ${getSLATimerColor(lead.slaStatus)}`}>
                      {lead.slaTimer}
                    </span>
                    <div className="ml-2">
                      {getSLAIcon(lead.slaStatus, lead.slaTimer)}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${getStatusColor(lead.status)}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <a href="#" className="text-sm text-blue-600 hover:text-blue-800 underline">
                    {lead.oppId}
                  </a>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {lead.customerName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {lead.province}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {lead.channel}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {lead.assignedDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {lead.followUpDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {lead.ageFromModify}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <button className="text-blue-600 hover:text-blue-800">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">แสดงผล</span>
          <select className="border border-gray-300 rounded px-2 py-1 text-sm">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <span className="text-sm text-gray-700">รายการ / หน้า</span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
            {'<'}
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">
            1
          </button>
          <span className="text-sm text-gray-700">จาก</span>
          <span className="text-sm font-semibold">12</span>
          <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
            {'>'}
          </button>
        </div>
        <div className="flex items-center">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 flex items-center justify-center">
            <span className="text-sm font-medium">TOP</span>
            <ArrowUpIcon className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>

     {/* Create Lead Modal (existing modal) */}
     {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full mx-4">
            {/* Modal Header */}
            <div className="flex flex-col items-center p-8 pb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">คุณได้รับ Lead ใหม่</h2>
              <p className="text-sm text-gray-500 text-center">
                ไฟพบเบอร์โทรศัพท์ในระบบ กรุณากรอก Lead ใหม่
              </p>
            </div>

            {/* Modal Body */}
            <div className="px-8 pb-8">
              <div className="space-y-4">
                {/* Row: ประเภท และ เบอร์โทรศัพท์ */}
                <div className="flex space-x-4">
                <div className="flex-1 relative">
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white">
                    <option>บุคคลธรรมดา</option>
                    <option>นิติบุคคล</option>
                  </select>
                  <label className="absolute top-0 left-3 -translate-y-1/2 px-1 bg-white text-sm text-gray-600">ประเภท</label>
                </div>
                  <div className="flex-1">
                    {/* <label className="block text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</label> */}
                    <input
                      type="text"
                      placeholder="เบอร์โทรศัพท์"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Row: ชื่อ (ไทย) และ นามสกุล (ไทย) */}
                <div className="flex space-x-4">
                  <div className="flex-1">
                    {/* <label className="block text-sm text-gray-600 mb-1">ชื่อ (ไทย)</label> */}
                    <input
                      type="text"
                      placeholder="ชื่อ (ไทย)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex-1">
                    {/* <label className="block text-sm text-gray-600 mb-1">นามสกุล (ไทย)</label> */}
                    <input
                      type="text"
                      placeholder="นามสกุล (ไทย)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex space-x-3 mt-8">
                <button
                  onClick={handleCloseModal}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleViewDetail}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  สร้าง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LeadModal Component */}
      <LeadModal
        isOpen={showLeadModal}
        onClose={handleCloseLeadModal}
        onNext={handleLeadNext}   // เปลี่ยนเป็น onNext เพื่อรับ selected leads
      />

      {/* EmployeeModal Component */}
      <EmployeeModal
        isOpen={showEmployeeModal}
        onClose={() => setShowEmployeeModal(false)}
        onTransfer={handleTransfer}
      />
    </div>
  );
};

export default LeadList;
