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
interface options {
  label: string;
  value?: string;
}

const VehicleDataForm: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [formData, setFormData] = useState<VehicleFormData>({
    productIntroduced: false,
    customerHasCar: null,
		customerWantsToSell: null,
		carType: '',
    brand: '',
    model: '',
    type: '',
    doors: '',
    year: '',
    gear: '',
    submodel: '',
    plateNumber: '',
    plateDigits: '',
    plateProvince: ''
  });

  const carTypeOption = [
    {label: 'เลือกประเภท'},
    {label: 'Car', value: 'Car'},
    {label: 'Pick-up', value: 'Pick-up'},
    {label: 'Motorcycle', value: 'Motorcycle' }
  ];
  const brandOptions = [
    {label: 'เลือกยี่ห้อ (Brand)' },
    {label: 'Toyota', value: 'Toyota'},
    {label: 'Honda', value: 'Honda'},
    {label: 'Nissan', value: 'Nissan'},
    {label: 'Mazda', value: 'Mazda'},
    {label: 'BMW', value: 'BMW'},
    { label: 'Mercedes', value: 'Mercedes' }
  ];
  const modelOptions = [
    {label: 'เลือกรุ่น (Model)' },
    {label: 'Camry', value: 'Camry'},
    {label: 'Corolla', value: 'Corolla'},
    {label: 'Vios', value: 'Vios'},
    {label: 'Yaris', value: 'Yaris'},
    { label: 'Prius', value: 'Prius' }
  ];
  // const yearOptions = Array.from({ length: 20 }, (_, i) => (2024 - i).toString());
  const yearOptions = [
    {label: 'เลือกปี (Year)' },
    {label: '2024', value: '2024'},
    {label: '2025', value: '2025'},
  ];
  const gearOptions = [
    { label: 'เลือกเกียร์ (Gear)' },
    { label: 'Auto', value: 'Auto' },
    { label: 'Manual', value: 'Manual' },
    { label: 'CVT', value: 'CVT' }
  ];
  const ccOption = [
    { label: 'เลือก CC เครื่องยนต์' },
    { label: '1.2', value: '1.2' },
    { label: '1.5', value: '1.5' },
    { label: '2.0', value: '2.0' }
  ];
  const plateProvinceOptions = [
    { label: 'เลือกจังหวัด' },
    { label: 'กรุงเทพมหานคร', value: 'กรุงเทพมหานคร' },
    { label: 'ชลบุรี', value: 'ชลบุรี' },
    { label: 'นนทบุรี', value: 'นนทบุรี' }
  ];
  const bankNameOptions = [
    { label: 'เลือกธนาคาร' },
    { label: 'ธนาคารธนชาต', value: 'ธนาคารธนชาต' },
    { label: 'ธนาคารกรุงศรีออโต้', value: 'ธนาคารกรุงศรีออโต้' },
    { label: 'ธนาคารกสิกรลิสซิ่ง', value: 'ธนาคารกสิกรลิสซิ่ง' }
  ];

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

  const handleInputChange = (field: keyof VehicleFormData, value: string, event: React.ChangeEvent<HTMLInputElement>) => {
    let val = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: val
    }));
  };

  const handleGetRatebook = () => {
    console.log('Getting ratebook with data:', formData);
    // Handle ratebook logic here
  };
	const SelectCustom: React.FC<{
		defaultValue: string;
		value?: string;
		options: options[];
		onChange: (value: string) => void;
		placeholder?: string;
	}> = ({ defaultValue, value, options, onChange }) => (
		<Select.Root defaultValue={value ? value : defaultValue} onValueChange={onChange}>
      <Select.Trigger className={`inline-flex items-center justify-between rounded-md border border-gray-300 px-4 py-2 w-48 bg-white shadow-sm text-sm ${(value == 'nodata' || value == '') ?  'text-neutral-300' : 'text-black' }`} >
        <Select.Value />
        <ChevronDown className="h-4 w-4 opacity-50 z-0" />
      </Select.Trigger>

      <Select.Content className="rounded-md border border-gray-300 bg-white shadow-md">
        <Select.Viewport className="p-1 z-40">
          {options.map((opt) => (
            <Select.Item
              key={opt.label}
              value={opt.value ?? 'nodata'}
              className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer flex items-center text-sm"
            >
              <Select.ItemText>{opt.label}</Select.ItemText>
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
        <div className="bg-slate-50 px-4 py-3 flex items-center justify-between">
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
          <div className="px-6 py-6 space-y-4">
            {/* Question 5 */}
            <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									3. ประเภทหลักประกันของลูกค้าเป็นประเภทใดคะ/ครับ
								</p>
              </div>
              <div className='col-2 text-right'>
                <SelectCustom
									defaultValue="nodata"
                  value={formData.carType}
                  options={carTypeOption}
                  onChange={(value) => handleSelectChange('carType', value)}
                />
              </div>
            </div>

						{/* Question 6 */}
						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									4. หลักประกันผ่อนหมดหรือยังคะ/ครับ
								</p>
							</div>
							<div className="col-2">
                <div className='text-right'>
									<button
                    onClick={() => handleRadioChange('customerWantsToSell', formData.customerWantsToSell || undefined)}
                    className={`px-4 py-2 font-bold text-sm border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ (formData.customerWantsToSell === null || formData.customerWantsToSell === 'yes') ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    หมดแล้ว
                  </button>
									<button
                    onClick={() => handleRadioChange('customerWantsToSell', formData.customerWantsToSell || undefined)}
                    className={`m-1 px-4 py-2 font-bold text-sm border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ (formData.customerWantsToSell === null || formData.customerWantsToSell === 'yes') ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ยังไม่หมด
                  </button>
								</div>
							</div>
            </div>

						<div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									5. ยี่ห้อรถของลูกค้า (Brand) อะไรคะ/ครับ
								</p>
							</div>
              <div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.brand}
                  options={brandOptions}
                  onChange={(value) => handleSelectChange('brand', value)}
                />
							</div>
            </div>

            <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									6. รุ่นรถของลูกค้า (Model) อะไรคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.model}
                  options={modelOptions}
                  onChange={(value) => handleSelectChange('model', value)}
                />
							</div>
            </div>
            
            <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									7. รถของลูกค้ากี่ปี (Year) คะ
								</p>
							</div>
							<div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.year}
                  options={yearOptions}
                  onChange={(value) => handleSelectChange('year', value)}
                />
							</div>
						</div>

            <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									8. เกียร์รถของลูกค้า (Gear) เป็นแบบไหนคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.gear}
                  options={gearOptions}
                  onChange={(value) => handleSelectChange('gear', value)}
                />
							</div>
            </div>


            <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									9. เครื่องยนต์ของลูกค้ากี่ CC คะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
								<SelectCustom
									defaultValue="nodata"
                  value={formData.type}
                  options={ccOption}
                  onChange={(value) => handleSelectChange('type', value)}
                />
							</div>
            </div>
            
            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									10. ขอทราบหมวดอักษรของทะเบียนรถของลูกค้าค่ะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='หมวดอักษร'
                  value={formData.plateNumber}
                  onChange={(event) =>  handleInputChange('plateNumber', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
            </div>
            
            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									11. ขอทราบเลขทะเบียนรถของลูกค้าค่ะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='เลขทะเบียน'
                  value={formData.plateDigits}
                  onChange={(event) =>  handleInputChange('plateDigits', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
            </div>
            
            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									12. เขอทราบจังหวัดทะเบียนรถของลูกค้าค่ะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.plateProvince}
                  options={plateProvinceOptions}
                  onChange={(value) => handleSelectChange('plateProvince', value)}
                />
							</div>
            </div>

            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									13. ขอสอบถามว่าลูกค้าจัดรีไฟแนนซ์อยู่ที่ไหนคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.plateProvince}
                  options={bankNameOptions}
                  onChange={(value) => handleSelectChange('plateProvince', value)}
                />
							</div>
            </div>

            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									14. เจ้าที่ลูกค้ากำลังรีไฟแนนซ์อยู่ (หากไม่อยู่ในตัวเลือก)
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='โปรดระบุ'
                  value={formData.plateDigits}
                  onChange={(event) =>  handleInputChange('plateDigits', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
            </div>

            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									15. เหลือระยะเวลาผ่อนประมาณเท่าไหร่คะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='โปรดระบุ'
                  value={formData.plateDigits}
                  onChange={(event) =>  handleInputChange('plateDigits', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
            </div>

            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									16. ขอสอบถามประวัติการผ่อนชำระค่ะ/ครับ (optional)
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='โปรดระบุ'
                  value={formData.plateDigits}
                  onChange={(event) =>  handleInputChange('plateDigits', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
            </div>

            <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									17. ยอดหนี้คงเหลือของลูกค้าเท่าไหร่คะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='โปรดระบุ'
                  value={formData.plateDigits}
                  onChange={(event) =>  handleInputChange('plateDigits', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
            </div>
            
						{/* Get Ratebook Button */}
						<div className="flex justify-end">
              <button
                onClick={handleGetRatebook}
                className="bg-blue-600 w-48 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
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