'use client';
import React, { useEffect, useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { X as XIcon } from 'lucide-react';
import Image from "next/image";
import ThaiDatePicker from '../components/ThaiDatePicker';

export interface FilterData {
  status: string;
  region: string;
  district: string;
  subdistrict: string;
  province: string;
  leadGroup: string;
  hotLead: string;
  leadId: string;
  oppId: string;
  pin: string;
  agentName: string;
  team: string;
  customerPhone: string;
  customerName: string;
  customerEmail: string;
  productType: string;
  productCategory: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterData) => void;
  initialFilters?: Partial<FilterData>;
}

const defaultFilters: FilterData = {
  status: '',
  region: '',
  district: '',
  subdistrict: '',
  province: '',
  leadGroup: '',
  hotLead: '',
  leadId: '',
  oppId: '',
  pin: '',
  agentName: '',
  team: '',
  customerPhone: '',
  customerName: '',
  customerEmail: '',
  productType: '',
  productCategory: ''
};

type DateRange = { start: Date | null; end: Date | null };

export default function SearchFiltersModal({ isOpen, onClose, onApply, initialFilters }: Props) {
  const [filters, setFilters] = useState<FilterData>(defaultFilters);

  // date picker state
  const [startDate, setStartDate] = useState<string>(''); // formatted Thai strings e.g. "01/02/2568"
  const [endDate, setEndDate] = useState<string>('');
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null });

  useEffect(() => {
    if (isOpen) {
      setFilters({ ...defaultFilters, ...(initialFilters || {}) });
      // optional: if initialFilters contains date-like fields, map them here
      // e.g. setStartDate(initialFilters?.dateFrom || '');
      // setEndDate(initialFilters?.dateTo || '');
    }
  }, [isOpen, initialFilters]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  const handleInputChange = (field: keyof FilterData, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const DropdownField = ({
    label,
    field,
    options,
    placeholder = 'เลือก...'
  }: {
    label: string;
    field: keyof FilterData;
    options: string[];
    placeholder?: string;
  }) => (
    <div className="flex-1 min-w-0">
      <select
        value={filters[field]}
        onChange={(e) => handleInputChange(field, e.target.value)}
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-dropdown-arrow bg-no-repeat bg-right pr-8"
        style={{
          backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e")`,
          backgroundSize: '20px',
          backgroundPosition: 'right 8px center'
        }}
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  const InputField = ({
    placeholder,
    field,
    icon
  }: {
    placeholder: string;
    field: keyof FilterData;
    icon?: React.ReactNode;
  }) => (
    <div className="flex-1 min-w-0 relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform text-black -translate-y-1/2">
          {icon}
        </div>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={filters[field]}
        onChange={(e) => handleInputChange(field, e.target.value)}
        className={`w-full px-3 py-2 text-sm border border-gray-300 text-gray-400 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
          icon ? 'pl-10' : ''
        }`}
      />
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white/50  flex items-start justify-center p-6" aria-modal="true" role="dialog">
      {/* backdrop */}
      <div className="absolute inset-0 bg-opacity-20" onClick={onClose} />

      {/* panel */}
      <div className="relative z-10 mt-30 w-full max-w-6xl bg-white rounded-lg border overflow-auto max-h-[90vh]">
        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 ">
          <h3 className="text-lg font-semibold text-black">ตัวกรอง</h3>
          <button className="btn btn-outline btn-accent px-8">
            <Image src="/clear.svg" alt="Clear" width={16} height={16} />
            เคลียร์
          </button>
        </div>

        {/* body */}
        <div className="p-6 space-y-4">
          {/* Row 1 - use ThaiDatePicker (spans both columns) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <ThaiDatePicker
                startValue={startDate}
                endValue={endDate}
                onStartChange={(d) => setStartDate(d)}
                onEndChange={(d) => setEndDate(d)}
                dateRange={dateRange}
                onDateRangeChange={(r) => setDateRange(r)}
                placeholder={{ start: 'เลือกวันที่เริ่มต้น', end: 'เลือกวันที่สิ้นสุด' }}
              />
            </div>
          </div>

          {/* rest of the form */}
          <div className="grid grid-cols-2 gap-4">
            <div className="select-floating w-full bg-white border-[#e8edf3]">
              <select  className="select bg-white " aria-label="Select floating label" id="selectFloating1">
                <option>มาริษา ครับผม</option>
                <option>The Shawshank Redemption</option>
                <option>Pulp Fiction</option>
                <option>The Dark Knight</option>
                <option>List</option>
              </select>
              <label className="select-floating-label bg-white text-gray-400" htmlFor="selectFloating1">Agent name</label>
            </div>

            <div className="select-floating w-full bg-white">
              <select className="select bg-white" aria-label="Select floating label" id="selectFloating2">
                <option>JBJB</option>
                <option>The Shawshank Redemption</option>
                <option>Pulp Fiction</option>
                <option>The Dark Knight</option>
                <option>List</option>
              </select>
              <label className="select-floating-label bg-white text-gray-400" htmlFor="selectFloating2">Team</label>
            </div>
          </div>

          {/* Row 2 - Other components in flex layout */}
          <div className="flex flex-wrap gap-4">
            <DropdownField
              label="สถานะ"
              field="province"
              options={["Online", "Walk-in", "Referral", "Telemarketing", "Event"]}
            />

            <DropdownField
              label="ช่องทาง"
              field="subdistrict"
              options={["ประกันชีวิต", "ประกันวินาศภัย", "ประกันสุขภาพ", "ประกันอุบัติเหตุ"]}
            />

            <DropdownField
              label="ประเภทหลักประกัน"
              field="leadGroup"
              options={["Group A", "Group B", "Group C", "VIP"]}
            />

            <DropdownField
              label="Lead Group"
              field="leadGroup"
              options={["Group A", "Group B", "Group C", "VIP"]}
            />
          </div>

          {/* Row 3 */}
          <div className="flex flex-wrap gap-4">
            <InputField
              placeholder="ชื่อ"
              field="customerName"
            />
            <InputField
              placeholder="นามสกุล"
              field="customerEmail"
            />
          </div>

          {/* Row 4 */}
          <div className="flex flex-wrap gap-4">
            <InputField
              placeholder="ทะเบียนรถ/เลขที่โฉนด"
              field="productType"
            />
            <InputField
              placeholder="หมวดอักษร"
              field="customerName"
            />
            <InputField
              placeholder="เลขทะเบียนรถ/เลขที่โฉนด"
              field="customerEmail"
            />
            <DropdownField
              label="จังหวัด"
              field="province"
              options={["Group A", "Group B", "Group C", "VIP"]}
            />
          </div>

          <div className="grid grid-cols-4 gap-4">
            <InputField
              placeholder="Lead ID"
              field="customerName"
            />
            <InputField
              placeholder="OPP ID"
              field="customerEmail"
            />
            <DropdownField
              label="Hot Lead"
              field="hotLead"
              options={["ใช่", "ไม่ใช่"]}
            />
            <div></div>
          </div>
        </div>

        {/* footer */}
        <div className="flex items-center justify-center px-6 py-4 space-x-3">
          <button className="btn btn-outline btn-accent px-8" onClick={onClose}>ยกเลิก</button>
          <button
            onClick={() => onApply(filters)}
            className="btn btn-accent text-white px-10"
          >
            ยืนยัน
          </button>
        </div>
      </div>
    </div>
  );
}
