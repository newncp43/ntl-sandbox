'use client';
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface VehicleFormData {
  productIntroduced: boolean;
  customerHasCar: 'yes' | 'no' | null;
  customerWantsToSell: 'yes' | 'no' | null;
  brand: string;
  model: string;
  type: string;
  doors: string;
  year: string;
  gear: string;
  submodel: string;
  plateNumber: string;
  plateDigits: string;
  plateProvince: string;
}

const VehicleDataForm: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [formData, setFormData] = useState<VehicleFormData>({
    productIntroduced: false,
    customerHasCar: null,
    customerWantsToSell: null,
    brand: 'Toyota',
    model: 'Camry',
    type: 'Sedan',
    doors: '4 ประตู',
    year: '2015',
    gear: 'Auto',
    submodel: 'SE Nightshade Hybrid',
    plateNumber: 'กข',
    plateDigits: '1234',
    plateProvince: 'กกก'
  });

  const brandOptions = ['Toyota', 'Honda', 'Nissan', 'Mazda', 'BMW', 'Mercedes'];
  const modelOptions = ['Camry', 'Corolla', 'Vios', 'Yaris', 'Prius'];
  const typeOptions = ['Sedan', 'SUV', 'Hatchback', 'Pickup', 'Coupe'];
  const doorOptions = ['2 ประตู', '4 ประตู', '5 ประตู'];
  const yearOptions = Array.from({ length: 20 }, (_, i) => (2024 - i).toString());
  const gearOptions = ['Auto', 'Manual', 'CVT'];
  const submodelOptions = ['SE Nightshade Hybrid', 'LE', 'XLE', 'Limited', 'Platinum'];
  const plateProvinceOptions = ['กกก', 'กทม', 'นบ', 'นท', 'ปท'];

  const handleRadioChange = (field: 'customerHasCar' | 'customerWantsToSell', value: 'yes' | 'no') => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSelectChange = (field: keyof VehicleFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInputChange = (field: keyof VehicleFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGetRatebook = () => {
    console.log('Getting ratebook with data:', formData);
    // Handle ratebook logic here
  };

  const CustomSelect: React.FC<{
    value: string;
    options: string[];
    onChange: (value: string) => void;
    placeholder?: string;
  }> = ({ value, options, onChange, placeholder }) => (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent "
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  );

  const RadioGroup: React.FC<{
    name: string;
    value: 'yes' | 'no' | null;
    onChange: (value: 'yes' | 'no') => void;
  }> = ({ name, value, onChange }) => (
    <div className="flex items-center gap-4">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          name={name}
          checked={value === 'yes'}
          onChange={() => onChange('yes')}
          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
        />
        <span className="text-sm ">ใช่</span>
      </label>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          name={name}
          checked={value === 'no'}
          onChange={() => onChange('no')}
          className="w-4 h-4 text-gray-300 border-gray-300 focus:ring-gray-500"
        />
        <span className="text-sm ">ไม่ใช่</span>
      </label>
    </div>
  );

  return (
    <div className="max-w-[2000px] mx-auto">
      {/* Main Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-50 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-6 h-4">
              <ChevronDown 
                className={`w-4 h-4 text-gray-600 cursor-pointer hover:text-gray-800 transition-all ${isExpanded ? 'transform rotate-0' : 'transform -rotate-90'}`}
                onClick={() => setIsExpanded(!isExpanded)}
              />
            </div>
            <h2 className="text-lg font-bold text-gray-700 ">
              ข้อมูลรถ
            </h2>
          </div>
        </div>

        {/* Form Content */}
        {isExpanded && (
          <div className="px-6 py-4 space-y-4">
            {/* Question 5 */}
            <div className="flex items-start gap-1">
              <span className="text-sm text-red-500  leading-5">*</span>
              <span className="text-sm text-gray-700  leading-5">5.</span>
              <span className="text-sm text-gray-700  leading-5 flex-1">
                นำเข้าข้อมูล Product แล้วสิทธิ์สินเชื่อเพื่อคาดบริรท
              </span>
            </div>

            {/* Question 6 */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">6.</span>
                <span className="text-sm text-gray-700  leading-5">
                  ลูกค้ามีนับยอนจากที่ใช้ในขณะ/ครับ
                </span>
              </div>
              <RadioGroup
                name="customerHasCar"
                value={formData.customerHasCar}
                onChange={(value) => handleRadioChange('customerHasCar', value)}
              />
            </div>

            {/* Question 7 */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">7.</span>
                <span className="text-sm text-gray-700  leading-5">
                  ลูกค้ามีต้องหมดหรือขิยกข้าว/ครับ
                </span>
              </div>
              <RadioGroup
                name="customerWantsToSell"
                value={formData.customerWantsToSell}
                onChange={(value) => handleRadioChange('customerWantsToSell', value)}
              />
            </div>

            {/* Question 8 - Brand */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">8.</span>
                <span className="text-sm text-gray-700  leading-5">
                  ม้าตรณของจากท้า (Brand) ละไรค่ะ/ครับ
                </span>
              </div>
              <div className="w-48">
                <CustomSelect
                  value={formData.brand}
                  options={brandOptions}
                  onChange={(value) => handleSelectChange('brand', value)}
                />
              </div>
            </div>

            {/* Question 9 - Model */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">9.</span>
                <span className="text-sm text-gray-700  leading-5">
                  รุ่นรถของจากท้า (Model) ละไรค่ะ/ครับ
                </span>
              </div>
              <div className="w-48">
                <CustomSelect
                  value={formData.model}
                  options={modelOptions}
                  onChange={(value) => handleSelectChange('model', value)}
                />
              </div>
            </div>

            {/* Question 10 - Type */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">10.</span>
                <span className="text-sm text-gray-700  leading-5">
                  ประเภทรถ (Type) ลูกค้าละไรค่ะ/ครับ
                </span>
              </div>
              <div className="w-48">
                <CustomSelect
                  value={formData.type}
                  options={typeOptions}
                  onChange={(value) => handleSelectChange('type', value)}
                />
              </div>
            </div>

            {/* Question 11 - Doors */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">11.</span>
                <span className="text-sm text-gray-700  leading-5">
                  รถของลูกค้ากี่ประตู (Door) ค่ะ/ครับ
                </span>
              </div>
              <div className="w-48">
                <CustomSelect
                  value={formData.doors}
                  options={doorOptions}
                  onChange={(value) => handleSelectChange('doors', value)}
                />
              </div>
            </div>

            {/* Question 12 - Year */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">12.</span>
                <span className="text-sm text-gray-700  leading-5">
                  รถของลูกค้าปีไหน (Year) ค่ะ
                </span>
              </div>
              <div className="w-48">
                <CustomSelect
                  value={formData.year}
                  options={yearOptions}
                  onChange={(value) => handleSelectChange('year', value)}
                />
              </div>
            </div>

            {/* Question 13 - Gear */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">13.</span>
                <span className="text-sm text-gray-700  leading-5">
                  เกียร์รถของลูกค้า (Gear) เป็นแบบไหนค่ะ/ครับ
                </span>
              </div>
              <div className="w-48">
                <CustomSelect
                  value={formData.gear}
                  options={gearOptions}
                  onChange={(value) => handleSelectChange('gear', value)}
                />
              </div>
            </div>

            {/* Question 14 - Submodel */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">14.</span>
                <span className="text-sm text-gray-700  leading-5">
                  รูปย่อยของลูกค้า (Submodel) เป็นแบบไหนค่ะ/ครับ
                </span>
              </div>
              <div className="w-48">
                <CustomSelect
                  value={formData.submodel}
                  options={submodelOptions}
                  onChange={(value) => handleSelectChange('submodel', value)}
                />
              </div>
            </div>

            {/* Question 15 - License Plate */}
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-1">
                <span className="text-sm text-red-500  leading-5">*</span>
                <span className="text-sm text-gray-700  leading-5">15.</span>
                <span className="text-sm text-gray-700  leading-5">
                  ทะเบียนรถของลูกค้า :
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={formData.plateNumber}
                  onChange={(e) => handleInputChange('plateNumber', e.target.value)}
                  className="w-12 px-2 py-2 text-sm text-center bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent "
                  placeholder="กข"
                />
                <input
                  type="text"
                  value={formData.plateDigits}
                  onChange={(e) => handleInputChange('plateDigits', e.target.value)}
                  className="w-14 px-2 py-2 text-sm text-center bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent "
                  placeholder="1234"
                />
                <div className="w-18">
                  <CustomSelect
                    value={formData.plateProvince}
                    options={plateProvinceOptions}
                    onChange={(value) => handleSelectChange('plateProvince', value)}
                  />
                </div>
              </div>
            </div>

            {/* Get Ratebook Button */}
            <div className="pt-4">
              <button
                onClick={handleGetRatebook}
                className="w-full py-3 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors  font-medium"
              >
                Get Ratebook
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleDataForm;