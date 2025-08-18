'use client';
import React, { useState, useMemo, useRef } from 'react';
import { 
  FunnelIcon, 
  PlusIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  NoSymbolIcon,
  FireIcon,
  UserIcon,
  EyeIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import LeadModal from '../components/LeadModal';
import EmployeeModal from '../components/EmployeeModal';
import SearchFiltersModal from '../components/SearchFilters';
import Link from 'next/link';

interface Lead {
  id: string;
  slaTimer: string;
  slaStatus: 'hot' | 'normal' | 'cold';
  status: string;
  oppId: string;
  leadId: string;
  campaign: string;
  leadGroup: string;
  rating: number; // 1-5
  customerName: string;
  province: string;
  channel: string;
  assignedDate: string;
  followUpDate: string;
  ageFromModify: string; // used for "Aging from Last Modify Date"
  leadExpiredDate: string;
  hotLead: boolean;
  agentName: string;
  team: string;
}

interface LeadData {
  oppId: string;
  name: string;
  phone: string;
}

interface LeadResult {
  oppId: string;
  name: string;
  phone: string;
}

interface LeadListProps {
  className?: string;
}

const LeadList: React.FC<LeadListProps> = ({ className = '' }) => {
  const [sortField, setSortField] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [showModal, setShowModal] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);

  // --- input states (what user types / visible inputs) ---
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  const [agentNameFilter, setAgentNameFilter] = useState<string>('');
  const [teamFilter, setTeamFilter] = useState<string>('');

  // --- applied filters (used by the table) ---
  const [appliedDateFrom, setAppliedDateFrom] = useState<string>('');
  const [appliedDateTo, setAppliedDateTo] = useState<string>('');
  const [appliedAgentName, setAppliedAgentName] = useState<string>('');
  const [appliedTeam, setAppliedTeam] = useState<string>('');

  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedLeads, setSelectedLeads] = useState<LeadResult[]>([]);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);

  // ref for horizontal scrolling
  const tableWrapperRef = useRef<HTMLDivElement | null>(null);

  // Mock data with new fields
  const baseLeads: Lead[] = [
    {
      id: '1',
      slaTimer: '00:01',
      slaStatus: 'hot',
      status: 'ใหม่',
      oppId: 'OPPID1234567890123456',
      leadId: 'LID-0001',
      campaign: 'Campaign A',
      leadGroup: 'Hot',
      rating: 5,
      customerName: 'นายสมพร แสงสี',
      province: 'กรุงเทพ',
      channel: 'Digital',
      assignedDate: '03/02/2025 14:30',
      followUpDate: '18/03/2568 10:00',
      ageFromModify: '20 วัน',
      leadExpiredDate: '18/04/2568',
      hotLead: true,
      agentName: 'ศุภกิจ ประสานงาน',
      team: 'GL เลขานุการ (แนบ)'
    },
    {
      id: '2',
      slaTimer: '',
      slaStatus: 'normal',
      status: 'ติดต่อ',
      oppId: 'OPPID1234567890123457',
      leadId: 'LID-0002',
      campaign: 'Campaign B',
      leadGroup: 'Warm',
      rating: 4,
      customerName: 'นางสาวสมใจ ดีใจ',
      province: 'ชลบุรี',
      channel: 'Partner',
      assignedDate: '03/02/2025 14:30',
      followUpDate: '18/03/2568 10:00',
      ageFromModify: '20 วัน',
      leadExpiredDate: '25/04/2568',
      hotLead: false,
      agentName: 'วิไล สุขสันต์',
      team: 'GL เลขานุการ (แนบ)'
    },
    {
      id: '3',
      slaTimer: '',
      slaStatus: 'cold',
      status: 'ยกเลิก',
      oppId: 'OPPID1234567890123458',
      leadId: 'LID-0003',
      campaign: 'Campaign C',
      leadGroup: 'Cold',
      rating: 2,
      customerName: 'นายธนา ร่วมสุข',
      province: 'เชียงใหม่',
      channel: 'Digital',
      assignedDate: '05/02/2025 14:30',
      followUpDate: '15/03/2568 10:00',
      ageFromModify: '60 วัน',
      leadExpiredDate: '15/04/2568',
      hotLead: false,
      agentName: 'สมชาย วิจิตร',
      team: 'Sales Team A'
    },
    {
      id: '4',
      slaTimer: '20:00',
      slaStatus: 'normal',
      status: 'ส่งมาด',
      oppId: 'OPPID1234567890123459',
      leadId: 'LID-0004',
      campaign: 'Campaign A',
      leadGroup: 'Warm',
      rating: 3,
      customerName: 'นางสาวบุษร ประหยัดดวง',
      province: 'ภูเก็ต',
      channel: 'BAY',
      assignedDate: '07/02/2025 14:30',
      followUpDate: '22/03/2568 10:00',
      ageFromModify: '60 วัน',
      leadExpiredDate: '22/04/2568',
      hotLead: true,
      agentName: 'ศุภกิจ ประสานงาน',
      team: 'Sales Team B'
    },
    {
      id: '5',
      slaTimer: '20:01',
      slaStatus: 'normal',
      status: 'ระหว่างดำเนินการ',
      oppId: 'OPPID1234567890123460',
      leadId: 'LID-0005',
      campaign: 'Campaign D',
      leadGroup: 'Hot',
      rating: 5,
      customerName: 'นางสาวธรรม สมบูรณ์',
      province: 'นครราชสีมา',
      channel: 'Internal',
      assignedDate: '12/02/2025 14:30',
      followUpDate: '25/03/2568 10:00',
      ageFromModify: '60 วัน',
      leadExpiredDate: '30/04/2568',
      hotLead: true,
      agentName: 'วิไล สุขสันต์',
      team: 'GL เลขานุการ (แนบ)'
    },
    {
      id: '6',
      slaTimer: '30:00',
      slaStatus: 'hot',
      status: 'สร้างรายงานแล้ว',
      oppId: 'OPPID1234567890123461',
      leadId: 'LID-0006',
      campaign: 'Campaign B',
      leadGroup: 'Hot',
      rating: 4,
      customerName: 'นายอนันต์ สุขดี',
      province: 'กรุงเทพ',
      channel: 'TOPUP',
      assignedDate: '14/02/2025 14:30',
      followUpDate: '26/03/2568 10:00',
      ageFromModify: '60 วัน',
      leadExpiredDate: '01/05/2568',
      hotLead: true,
      agentName: 'สมชาย วิจิตร',
      team: 'Sales Team A'
    },
    {
      id: '7',
      slaTimer: '00:00',
      slaStatus: 'hot',
      status: 'หมดอายุ',
      oppId: 'OPPID1234567890123462',
      leadId: 'LID-0007',
      campaign: 'Campaign C',
      leadGroup: 'Cold',
      rating: 1,
      customerName: 'นางสาววิมาน สุวรรณ',
      province: 'สงขลา',
      channel: 'Partner',
      assignedDate: '17/02/2025 14:30',
      followUpDate: '28/03/2568 10:00',
      ageFromModify: '60 วัน',
      leadExpiredDate: '28/04/2568',
      hotLead: false,
      agentName: 'มานะ ทำดี',
      team: 'Sales Team B'
    }
  ];

  // generator mock data with new fields
  const extra = Array.from({ length: 50 }, (_, i) => ({
    id: `${i + 8}`,
    slaTimer: i % 3 === 0 ? '15:00' : i % 3 === 1 ? '30:00' : '',
    slaStatus: (i % 3 === 0 ? 'hot' : i % 3 === 1 ? 'normal' : 'cold') as 'hot' | 'normal' | 'cold',
    status: ['ใหม่', 'ติดต่อ', 'ยกเลิก', 'ส่งมาด'][i % 4],
    oppId: `OPPID123456789012${(3463 + i).toString()}`,
    leadId: `LID-${(i + 8).toString().padStart(4, '0')}`,
    campaign: ['Campaign A','Campaign B','Campaign C','Campaign D'][i % 4],
    leadGroup: ['Hot','Warm','Cold'][i % 3],
    rating: (i % 5) + 1,
    customerName: `ลูกค้า${i + 8} ทดสอบ`,
    province: ['กรุงเทพ', 'ชลบุรี', 'เชียงใหม่', 'ภูเก็ต'][i % 4],
    channel: ['Digital', 'Partner', 'BAY', 'Internal'][i % 4],
    assignedDate: '20/02/2025 14:30',
    followUpDate: '25/03/2568 10:00',
    ageFromModify: `${20 + (i % 50)} วัน`,
    leadExpiredDate: `0${(i % 30) + 1}/04/2568`,
    hotLead: i % 4 === 0,
    agentName: ['ศุภกิจ ประสานงาน', 'วิไล สุขสันต์', 'สมชาย วิจิตร', 'มานะ ทำดี'][i % 4],
    team: ['GL เลขานุการ (แนบ)', 'Sales Team A', 'Sales Team B'][i % 3]
  }));

  const allLeads: Lead[] = [...baseLeads, ...extra];

  // Filter and search logic (รวมทั้งการกรอง agent/team) - uses applied filters
  const filteredLeads = useMemo(() => {
    let result = allLeads.filter(lead => {
      if (appliedAgentName && !lead.agentName.toLowerCase().includes(appliedAgentName.toLowerCase())) {
        return false;
      }
      if (appliedTeam && !lead.team.toLowerCase().includes(appliedTeam.toLowerCase())) {
        return false;
      }

      // TODO: dateFrom/dateTo filtering ถ้าต้องการให้เปิดใช้งาน ให้ parse/compare assignedDate
      // keep flexible so demo data isn't blocked if format differs
      if (appliedDateFrom || appliedDateTo) {
        // placeholder for date filter logic
      }

      return true;
    });

    // Basic sorting (ถ้ามีการกำหนด sortField)
    if (sortField) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      result = result.slice().sort((a: any, b: any) => {
        const av = a[sortField];
        const bv = b[sortField];
        if (av == null && bv == null) return 0;
        if (av == null) return sortDirection === 'asc' ? -1 : 1;
        if (bv == null) return sortDirection === 'asc' ? 1 : -1;

        // ถ้าเป็นตัวเลข
        if (typeof av === 'number' && typeof bv === 'number') {
          return sortDirection === 'asc' ? av - bv : bv - av;
        }

        // ถ้าเป็นวันที่รูปแบบ ISO หรือ strings ปกติ
        const aStr = String(av).toLowerCase();
        const bStr = String(bv).toLowerCase();
        if (aStr < bStr) return sortDirection === 'asc' ? -1 : 1;
        if (aStr > bStr) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [appliedAgentName, appliedTeam, appliedDateFrom, appliedDateTo, allLeads, sortField, sortDirection]);

  // Pagination logic
  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLeads = filteredLeads.slice(startIndex, endIndex);

  // Pagination functions
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToPreviousPage = () => {
    goToPage(currentPage - 1);
  };

  const goToNextPage = () => {
    goToPage(currentPage + 1);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page
  };

  // Search function -> apply the input values to the applied filters
  const handleSearch = () => {
    setAppliedAgentName(agentNameFilter);
    setAppliedTeam(teamFilter);
    setAppliedDateFrom(dateFrom);
    setAppliedDateTo(dateTo);
    setCurrentPage(1); // Reset to first page when searching
  };

  // Clear filters function -> clear both input and applied filters
  const handleClearFilters = () => {
    setAgentNameFilter('');
    setTeamFilter('');
    setDateFrom('');
    setDateTo('');
    setAppliedAgentName('');
    setAppliedTeam('');
    setAppliedDateFrom('');
    setAppliedDateTo('');
    setCurrentPage(1);
  };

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

  const getHotLeadIcon = (hot: boolean) => {
    return hot ? <FireIcon className="w-4 h-4 text-red-500" /> : <NoSymbolIcon className="w-4 h-4 text-gray-400" />;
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

  const handleOpenLeadModal = () => {
    setShowLeadModal(true);
  };

  const handleCloseLeadModal = () => {
    setShowLeadModal(false);
  };

  const handleLeadNext = (leads: LeadResult[]) => {
    setSelectedLeads(leads);
    setShowLeadModal(false);
    setShowEmployeeModal(true);
    console.log('LeadModal -> selected leads:', leads);
  };

  const handleTransfer = (employee: { id: string; firstName?: string; lastName?: string } | null) => {
    if (!employee) return;
    console.log('Transfer leads:', selectedLeads, 'to employee:', employee);
    setShowEmployeeModal(false);
  };

  const handleLeadModalSubmit = (data: LeadData) => {
    console.log('Lead search data:', data);
    setShowLeadModal(false);
  };

  const handleViewDetail = () => {
    console.log('View detail clicked');
    setShowModal(false);
  };

  // horizontal scroll helpers
  const scrollTableLeft = (distance = 300) => {
    if (!tableWrapperRef.current) return;
    tableWrapperRef.current.scrollBy({ left: -distance, behavior: 'smooth' });
  };

  const scrollTableRight = (distance = 300) => {
    if (!tableWrapperRef.current) return;
    tableWrapperRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <div className={`bg-white ${className}`}>
      {/* Breadcrumb */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Link href='agentdashboard' >หน้าแรก</Link>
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
              onClick={() => setShowAdvancedFilters(true)}
              className="flex items-center px-4 py-2 border-none rounded-md hover:bg-gray-50 bg-[#E9EFFD] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <FunnelIcon className="w-6 h-6 mr-2 text-blue-500" />
              <span className="text-sm font-medium text-gray-700">
                ฟิลเตอร์
              </span>
            </button>
            <button 
              onClick={handleClearFilters}
              className="flex items-center px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              เคลียร์
            </button>
            <button 
              onClick={handleSearch}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              ค้นหา
            </button>
          </div>
        </div>
      </div>

      {/* Filters Section (inputs bind to input states, not applied filters) */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Opportunity ของวันที่ที่ Assign :
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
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
                onChange={(e) => setDateTo(e.target.value)}
                min={dateFrom || undefined}
                max={new Date().toISOString().split('T')[0]}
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
              placeholder="ศุภกิจ ประสานงาน"
              value={agentNameFilter}
              onChange={(e) => setAgentNameFilter(e.target.value)}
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
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>      
      </div>

      {/* Actions Bar */}
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold">รายการค้นหา</h2>
          <span className="text-sm text-gray-600">
            ผลการค้นหา <span className="font-semibold text-blue-600">{filteredLeads.length}</span> รายการ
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
      <div className="relative">
        {/* scroll controls */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 z-20 flex space-x-2">
          <button
            aria-label="Scroll left"
            onClick={() => scrollTableLeft(300)}
            className="p-1 bg-white border rounded shadow hover:bg-gray-50"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <button
            aria-label="Scroll right"
            onClick={() => scrollTableRight(300)}
            className="p-1 bg-white border rounded shadow hover:bg-gray-50"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-x-auto" ref={tableWrapperRef}>
          <table className="w-full min-w-[1400px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort('slaTimer')}>
                    เวลา คงเหลือ
                    {renderSortIcon('slaTimer')}
                  </div>
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort('status')}>
                    สถานะ
                    {renderSortIcon('status')}
                  </div>
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort('oppId')}>
                    OPP ID
                    {renderSortIcon('oppId')}
                  </div>
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead ID
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hot lead
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Agent
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Team
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  แคมเปญ
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  กลุ่ม Lead
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ชื่อ-นามสกุล
                  {renderSortIcon('customerName')}
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ประเภท
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ช่องทาง
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead Assigned Date
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead Follow Up Date
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aging from Last Modify Date
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead Expired Date
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ดูรายละเอียด
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className={`text-sm font-medium ${getSLATimerColor(lead.slaStatus)}`}>
                        {lead.slaTimer || '-'}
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
                    {lead.leadId}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">{getHotLeadIcon(lead.hotLead)}<span className="ml-2 text-sm">{lead.hotLead ? 'Hot' : '-'}</span></div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.agentName}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.team}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.campaign}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.leadGroup}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {/* render stars */}
                    <div title={`${lead.rating} / 5`} className="flex items-center">
                      <span className="text-sm font-medium mr-2">{lead.rating}</span>
                      <span className="text-xs">
                        {'★'.repeat(lead.rating) + '☆'.repeat(5 - lead.rating)}
                      </span>
                    </div>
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

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.leadExpiredDate}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button className="text-blue-600 hover:text-blue-800">
                      <EyeIcon className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Improved Pagination */}
      <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">แสดงผล</span>
          <select 
            value={itemsPerPage}
            onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span className="text-sm text-gray-700">รายการ / หน้า</span>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className={`px-3 py-1 border border-gray-300 rounded text-sm ${
              currentPage === 1 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            {'<'}
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">
            {currentPage}
          </button>
          <span className="text-sm text-gray-700">จาก</span>
          <span className="text-sm font-semibold">{totalPages}</span>
          <button 
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 border border-gray-300 rounded text-sm ${
              currentPage === totalPages 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            {'>'}
          </button>
        </div>
      </div>

      {/* Create Lead Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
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
                    <input
                      type="text"
                      placeholder="ชื่อ (ไทย)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex-1">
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
        onNext={handleLeadNext}
      />

      {/* EmployeeModal Component */}
      <EmployeeModal
        isOpen={showEmployeeModal}
        onClose={() => setShowEmployeeModal(false)}
        onTransfer={handleTransfer}
      />

      {/* Advanced Filters Modal (SearchFiltersModal) */}
      <SearchFiltersModal
        isOpen={showAdvancedFilters}
        onClose={() => setShowAdvancedFilters(false)}
        initialFilters={{
          agentName: agentNameFilter,
          team: teamFilter,
          district: dateFrom, // modal uses `district` / `region` for date placeholders
          region: dateTo
        }}
        onApply={(filters) => {
          // Apply immediately: copy to inputs and applied filters, then refresh table
          setAgentNameFilter(filters.agentName || '');
          setTeamFilter(filters.team || '');
          setDateFrom(filters.district || '');
          setDateTo(filters.region || '');

          setAppliedAgentName(filters.agentName || '');
          setAppliedTeam(filters.team || '');
          setAppliedDateFrom(filters.district || '');
          setAppliedDateTo(filters.region || '');

          setCurrentPage(1);
          setShowAdvancedFilters(false);
        }}
      />
    </div>
  );
};

export default LeadList;
