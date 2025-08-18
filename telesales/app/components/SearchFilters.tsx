import React, { useEffect, useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { X as XIcon } from 'lucide-react';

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

export default function SearchFiltersModal({ isOpen, onClose, onApply, initialFilters }: Props) {
  const [filters, setFilters] = useState<FilterData>(defaultFilters);

  useEffect(() => {
    if (isOpen) {
      setFilters({ ...defaultFilters, ...(initialFilters || {}) });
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
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-dropdown-arrow bg-no-repeat bg-right pr-8"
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

  const DatePickerField = ({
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
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type="date"
        placeholder={placeholder}
        value={filters[field]}
        onChange={(e) => handleInputChange(field, e.target.value)}
        className={`w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
          icon ? 'pl-10' : ''
        }`}
      />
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
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={filters[field]}
        onChange={(e) => handleInputChange(field, e.target.value)}
        className={`w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
          icon ? 'pl-10' : ''
        }`}
      />
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-6" aria-modal="true" role="dialog">
      {/* backdrop */}
      <div className="absolute inset-0 bg-opacity-20" onClick={onClose} />


      {/* panel */}
      <div className="relative z-10 w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-auto max-h-[90vh]">
        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h3 className="text-lg font-semibold">ฟิลเตอร์ขั้นสูง</h3>
          <button
            aria-label="Close advanced filters"
            onClick={onClose}
            className="p-2 rounded hover:bg-gray-100"
          >
            <XIcon size={18} />
          </button>
        </div>

        {/* body */}
        <div className="p-6 space-y-4">
          {/* Row 1 */}
          <div className="flex flex-wrap gap-4">
            <DropdownField
              label="สถานะ Opportunity"
              field="status"
              options={["New", "In Progress", "Qualified", "Closed Won", "Closed Lost"]}
            />

            <DatePickerField
              placeholder="ตำบล"
              field="district"
              icon={<Calendar size={16} />}
            />

            <DatePickerField
              placeholder="คิง"
              field="region"
              icon={<Calendar size={16} />}
            />

            <DropdownField
              label="ช่องทาง"
              field="province"
              options={["Online", "Walk-in", "Referral", "Telemarketing", "Event"]}
            />

            <DropdownField
              label="ประเภทหลักประกัน"
              field="subdistrict"
              options={["ประกันชีวิต", "ประกันวินาศภัย", "ประกันสุขภาพ", "ประกันอุบัติเหตุ"]}
            />

            <DropdownField
              label="Lead Group"
              field="leadGroup"
              options={["Group A", "Group B", "Group C", "VIP"]}
            />
          </div>

          {/* Row 2 */}
          <div className="flex flex-wrap gap-4">
            <DropdownField
              label="Hot Lead"
              field="hotLead"
              options={["Yes", "No"]}
            />
            <InputField
              placeholder="Lead ID"
              field="leadId"
            />
            <InputField
              placeholder="OPP ID"
              field="oppId"
            />
            <DropdownField
              label="PIN"
              field="pin"
              options={["Active", "Inactive", "Pending"]}
            />
            <DropdownField
              label="Agent name"
              field="agentName"
              options={["Agent 1", "Agent 2", "Agent 3", "Agent 4"]}
            />
            <DropdownField
              label="Team"
              field="team"
              options={["Team A", "Team B", "Team C", "Team D"]}
            />
          </div>

          {/* Row 3 */}
          <div className="flex flex-wrap gap-4">
            <InputField
              placeholder="เลขบัตรประชาชน/เลขนิติบุคคล"
              field="customerPhone"
            />
            <InputField
              placeholder="ชื่อ"
              field="customerName"
            />
            <InputField
              placeholder="นามสกุล"
              field="customerEmail"
            />
            <InputField
              placeholder="ทะเบียนรถ/เลขที่โฉนด"
              field="productType"
            />
            <InputField
              placeholder="ทะเบียนรถ/เลขที่โฉนด"
              field="productCategory"
            />
          </div>
        </div>

        {/* footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-md text-sm"
          >
            ยกเลิก
          </button>
          <button
            onClick={() => onApply(filters)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm"
          >
            ยืนยัน
          </button>
        </div>
      </div>
    </div>
  );
}
