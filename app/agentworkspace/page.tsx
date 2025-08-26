import React from 'react';
import { Car, Section } from 'lucide-react';
import Stepper, { StepperStep } from '../components/stepper';
import SectionStep, { StepSection } from '../components/Section';
import CustomerInfoCard, { CustomerData } from '../components/customer-info-card';
import Breadcrumb from '../components/breadcrumb';
import GreetingForm from '../components/GreetingForm';
import CarDetailsForm from '../components/CarDetailsForm';
import LoanCalculator from '../components/LoanCalculator';
import CustomerForm from '../components/CustomerForm';
import LocationShop from '../components/Location';
import AgentWorkFooter from '../components/agentWorkFooter';

type BreadcrumbItem = {
  label: string;
  href?: string;
  isActive?: boolean;
};


export default function AgentworkspacePage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'หน้าหลัก', href: '/' },
    { label: 'Leadlist', href: '/leadlist' },
    { label: 'L1234567890', isActive: true }
  ];

  const stepperSteps: StepperStep[] = [
    { id: 1, label: 'ใหม่', status: 'completed' },
    { id: 2, label: 'ติดตาม', status: 'current' },
    { id: 3, label: 'ส่งลาน', status: 'pending' },
    { id: 4, label: 'App-In', status: 'pending' },
    { id: 5, label: 'รออนุมัติ', status: 'pending' },
    { id: 6, label: 'อนุมัติแล้ว', status: 'pending' },
    { id: 7, label: 'สร้างสัญญาแล้ว', status: 'pending' }
  ];

  const sections: StepSection[] = [
    { id: 1, label: 'Geeting', status: 'completed' },
    { id: 2, label: 'ข้อมูลหลักประกัน', status: 'current' },
    { id: 3, label: 'คำนวณยอดจัด', status: 'calculate' },
    { id: 4, label: 'ข้อมูลลูกค้า', status: 'custInfo' },
    { id: 5, label: 'สาขาใกล้คุณ', status: 'branch' },
    { id: 6, label: 'เอกสารที่ต้องใช้', status: 'document' }
  ];

  const customerData: CustomerData = {
    leadId: 'L1234567890L1234567890L1234567890L1234567890L1234567890',
    oppId: 'OPP1234567890L1234567890L1234567890L1234567890L1234567890',
    content: 'website|car|loan|t1(08:30 - 12:00)',
    name: 'ชยุตพงษ์ กาญจนา',
    type: 'Existing',
    prefix: 'แบม',
    phone: '090-777-8888',
    address: '88/888 ถนนราษฎาพฤกษ์ แขวงบุคคโล เขตธนบุรี กทม 10600',
    occupation: 'พนักงานบริษัทเอกชน',
    age: 35,
    facebook: 'Chayutpong Kanjana',
    line: 'chayut.k',
    bucket: '-',
    pdpaConsent: true
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl  px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <Breadcrumb
              items={breadcrumbItems}
              showSmiley={true}
              smileyText="ดีเยี่ยม"
            />
          </div>
        </div>
      </div>

      {/* Stepper Section */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Stepper steps={stepperSteps} />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customer Info Card */}
          <div className="lg:col-span-1">
            <CustomerInfoCard customer={customerData} />
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 lg:col-span-2 space-y-6">
            {/* Greeting Form Step */}
            <SectionStep steps={sections} />
            <GreetingForm customer={customerData}/>
            <CarDetailsForm />
            <LoanCalculator />
            <CustomerForm customer={customerData}/>
            <LocationShop />
            <AgentWorkFooter />
            {/* ปรับส่วนอื่น ๆ ตามขั้นตอนถัดไป */}
          </div>
        </div>
      </div>
    </div>
  );
}