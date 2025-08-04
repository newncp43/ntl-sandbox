'use client';
import React, { useState } from 'react';
import CustomDropdown from "../components/CustomDropdown";
import { Calendar, MapPin } from 'lucide-react';

interface FilterData {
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

const SearchFilters: React.FC = () => {
  const [filters, setFilters] = useState<FilterData>({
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
    productCategory: '',
  });

  const handleInputChange = (field: keyof FilterData, value: string) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const DropdownField = ({ 
    label, 
    field, 
    options, 
    placeholder = "เลือก..." 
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

  return (
    <div className='p-4 border-b border-gray-200'>
      {/* <CustomDropdown 
        title="ตัวกรองการค้นหา" 
        defaultOpen={true}
        className="bg-white shadow-sm"
        titleClassName="bg-gray-50 hover:bg-gray-100 border-b"
        contentClassName="p-6"
      > */}
        <div className="space-y-4">
          {/* Row 1 */}
          <div className="flex flex-wrap gap-4">
            <DropdownField
              label="สถานะ Opportunity"
              field="status"
              options={['New', 'In Progress', 'Qualified', 'Closed Won', 'Closed Lost']}
            />
            <InputField
              placeholder="ตำบล"
              field="district"
              icon={<MapPin size={16} />}
            />
            <InputField
              placeholder="คิง"
              field="region"
              icon={<MapPin size={16} />}
            />
            <DropdownField
              label="ช่องทาง"
              field="province"
              options={['Online', 'Walk-in', 'Referral', 'Telemarketing', 'Event']}
            />
            <DropdownField
              label="ประเภทหลักประกัน"
              field="subdistrict"
              options={['ประกันชีวิต', 'ประกันวินาศภัย', 'ประกันสุขภาพ', 'ประกันอุบัติเหตุ']}
            />
            <DropdownField
              label="Lead Group"
              field="leadGroup"
              options={['Group A', 'Group B', 'Group C', 'VIP']}
            />
          </div>

          {/* Row 2 */}
          <div className="flex flex-wrap gap-4">
            <DropdownField
              label="Hot Lead"
              field="hotLead"
              options={['Yes', 'No']}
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
              options={['Active', 'Inactive', 'Pending']}
            />
            <DropdownField
              label="Agent name"
              field="agentName"
              options={['Agent 1', 'Agent 2', 'Agent 3', 'Agent 4']}
            />
            <DropdownField
              label="Team"
              field="team"
              options={['Team A', 'Team B', 'Team C', 'Team D']}
            />
          </div>

          {/* Row 3 */}
          <div className="flex flex-wrap gap-4">
            <InputField
              placeholder="เลขมือถือลูกค้า/เลขบัตรประชาชน"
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
              placeholder="กะเมียนรถ/เลขที่โฉนด"
              field="productType"
            />
            <InputField
              placeholder="กะเมียนรถ/เลขที่โฉนด"
              field="productCategory"
            />
          </div>

          {/* Action Buttons */}
          {/* <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              className="px-4 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              ล้างตัวกรอง
            </button>
            <button
              type="button"
              className="px-6 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              ค้นหา
            </button>
          </div> */}
        </div>
      {/* </CustomDropdown> */}
    </div>
  );
};

export default SearchFilters;