'use client';
import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import * as Select from "@radix-ui/react-select"

interface VehicleFormData {
  productIntroduced: boolean;
  customerHasCar: 'yes' | 'no' | null;
  customerWantsToSell: 'yes' | 'no' | null;
  carType: string;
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
		carType: 'Car',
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

  const carTypeOption = ['Car', 'Pick-up', 'Motorcycle', 'Land'];
  const brandOptions = ['Toyota', 'Honda', 'Nissan', 'Mazda', 'BMW', 'Mercedes'];
  const modelOptions = ['Camry', 'Corolla', 'Vios', 'Yaris', 'Prius'];
  const typeOptions = ['Sedan', 'SUV', 'Hatchback', 'Pickup', 'Coupe'];
  const doorOptions = ['2 ประตู', '4 ประตู', '5 ประตู'];
  const yearOptions = Array.from({ length: 20 }, (_, i) => (2024 - i).toString());
  const gearOptions = ['Auto', 'Manual', 'CVT'];
  const submodelOptions = ['SE Nightshade Hybrid', 'LE', 'XLE', 'Limited', 'Platinum'];
  const plateProvinceOptions = ['กกก', 'กทม', 'นบ', 'นท', 'ปท'];

  const handleRadioChange = (field: 'customerHasCar' | 'customerWantsToSell', value?: 'yes' | 'no') => {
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
	const SelectCustom: React.FC<{
		defaultValue: string;
		value: string;
		options: string[];
		onChange: (value: string) => void;
		placeholder?: string;
	}> = ({ defaultValue, value, options, onChange }) => (
		<Select.Root defaultValue={value} onValueChange={onChange}>
      <Select.Trigger className="inline-flex items-center justify-between rounded-md border border-gray-300 px-4 py-2 w-48 bg-white text-black shadow-sm">
        <Select.Value />
        <ChevronDown className="h-4 w-4 opacity-50 z-0" />
      </Select.Trigger>

      <Select.Content className="rounded-md border border-gray-300 bg-white shadow-md">
        <Select.Viewport className="p-1 z-40">
          {options.map((opt) => (
            <Select.Item
              key={opt}
              value={opt}
              className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer flex items-center"
            >
              <Select.ItemText>{opt}</Select.ItemText>
              <Select.ItemIndicator>
                <Check className="h-4 w-4 ml-2" />
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Viewport>
      </Select.Content>
    </Select.Root>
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
              หลักประกัน
            </h2>
          </div>
				</div>
        {/* Form Content */}
        {isExpanded && (
          <div className="px-2 py-4 space-y-4">
            {/* Question 5 */}
            <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									5. นำเข้าข้อมูล Product แล้วสิทธิ์สินเชื่อเพื่อคนมีรถ
								</p>
							</div>
            </div>

						{/* Question 6 */}
						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									6. รถคันนี้เป็นชื่อของลูกค้าใช่ไหมคะ/ครับ
								</p>
							</div>
							<div className="col-2">
								<div className='text-right'>
									<button
                    onClick={() => handleRadioChange('customerHasCar', formData.customerHasCar || undefined)}
                    className={`px-4 py-2 font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ (formData.customerHasCar === null || formData.customerHasCar === 'yes') ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    ใช่
                  </button>
									<button
                    onClick={() => handleRadioChange('customerHasCar', formData.customerHasCar || undefined)}
                    className={`m-1 px-4 py-2 font-bold border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ (formData.customerHasCar === null || formData.customerHasCar === 'yes') ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ไม่ใช่
                  </button>
								</div>
							</div>
            </div>

						{/* Question 7 */}
						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									7. รถคันนี้ผ่อนหมดหรือยังคะ/ครับ
								</p>
							</div>
							<div className="col-2">
								<div className='text-right'>
									<button
                    onClick={() => handleRadioChange('customerWantsToSell', formData.customerWantsToSell || undefined)}
                    className={`px-4 py-2 font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ (formData.customerWantsToSell === null || formData.customerWantsToSell === 'yes') ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    หมดแล้ว
                  </button>
									<button
                    onClick={() => handleRadioChange('customerWantsToSell', formData.customerWantsToSell || undefined)}
                    className={`m-1 px-4 py-2 font-bold border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ (formData.customerWantsToSell === null || formData.customerWantsToSell === 'yes') ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ยังไม่หมด
                  </button>
								</div>
							</div>
            </div>

						{/* Question 8 - Brand */}
						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									8. ประเภทประกันของลูกค้าเป็นประเภทใดคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="Car"
                  value={formData.carType}
                  options={carTypeOption}
                  onChange={(value) => handleSelectChange('carType', value)}
                />
							</div>
						</div>
						{/* Question 9 - Brand */}
						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									9. ยี่ห้อรถของลูกค้า (Brand) อะไรคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="Toyota"
                  value={formData.brand}
                  options={brandOptions}
                  onChange={(value) => handleSelectChange('brand', value)}
                />
							</div>
						</div>
						{/* Question 10 - Model */}
						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									10. รุ่นรถของลูกค้า (Model) อะไรคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="Camry"
                  value={formData.model}
                  options={modelOptions}
                  onChange={(value) => handleSelectChange('model', value)}
                />
							</div>
						</div>
						{/* Question 11 - Type */}
						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									11. ประเภทรถ (Type) อะไรคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="Sedan"
                  value={formData.type}
                  options={typeOptions}
                  onChange={(value) => handleSelectChange('type', value)}
                />
							</div>
						</div>
						{/* Question 12 - Door */}
						<div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									12. รถของลูกค้ากี่ประตู (Door) คะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="2 ประตู"
                  value={formData.doors}
                  options={doorOptions}
                  onChange={(value) => handleSelectChange('doors', value)}
                />
							</div>
						</div>
						{/* Question 13 - Year */}
						<div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									13. รถของลูกค้ากี่ปี (Year) คะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="2024"
                  value={formData.year}
                  options={yearOptions}
                  onChange={(value) => handleSelectChange('year', value)}
                />
							</div>
						</div>
						{/* Question 14 - Gear */}
						<div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									14. เกียร์รถของลูกค้า (Gear) เป็นแบบไหนคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="Auto"
                  value={formData.gear}
                  options={gearOptions}
                  onChange={(value) => handleSelectChange('gear', value)}
                />
							</div>
						</div>
						{/* Question 15 - Submodel */}
						<div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									15.  รุ่นย่อยของลูกค้า (Submodel) เป็นแบบไหนคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="SE Nightshade Hybrid"
                  value={formData.submodel}
                  options={submodelOptions}
                  onChange={(value) => handleSelectChange('submodel', value)}
                />
							</div>
						</div>
						{/* Question 16 - License Plate */}
						<div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700">
									<span className="text-red-500">*</span>
									16. ทะเบียนรถของลูกค้า
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="กกก"
                  value={formData.plateProvince}
                  options={plateProvinceOptions}
                  onChange={(value) => handleSelectChange('plateProvince', value)}
                />
							</div>
						</div>

						{/* Get Ratebook Button */}
						<div className="grid grid-cols-3">
							<div className="cols-1"></div>
							<div className="cols-2"></div>
							<div className="cols-3">
								<button
									onClick={handleGetRatebook}
									className="w-full py-3 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors  font-medium"
								>
									Get Ratebook
								</button>
							</div>
						</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleDataForm;