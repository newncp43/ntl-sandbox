'use client';
import React from 'react';
import { Car } from 'lucide-react';
import Stepper, { StepperStep } from '../components/stepper';
import CustomerInfoCard, { CustomerData } from '../components/customer-info-card';
import Breadcrumb from '../components/breadcrumb';
import GreetingForm from '../components/GreetingForm';
import CarDetailsForm from '../components/CarDetailsForm';
import LoanCalculator from '../components/LoanCalculator';
import CustomerForm from '../components/CustomerForm';
import Footer from '../components/Footer';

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

  const customerData: CustomerData = {
    leadId: 'L1234567890',
    oppId: 'OPPID000001',
    name: 'ชยุตพงษ์ กาญจนา',
    type: 'Existing',
    prefix: 'แบม',
    phone: '090-777-8888',
    address: '88/888 ถนนราษฎาพฤกษ์ แขวงบุคคโล เขตธนบุรี กทม 10600',
    occupation: 'พนักงานบริษัท',
    facebook: 'Chayutpong Kanjana',
    line: 'chayut.k',
    bucket: '-',
    pdpaConsent: true
  };

  return (
    <div className="min-h-screen bg-gray-50">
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

      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Stepper steps={stepperSteps} />
        </div>
      </div>

      <div className="max-w-[1600px] px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <CustomerInfoCard customer={customerData} />
          </div>
          <div id="rightColumn" className="lg:col-span-2 space-y-6">
            <GreetingForm />
            <CarDetailsForm />
            <LoanCalculator />
            <CustomerForm />
            <div style={{ height: '64px', paddingBottom: 'env(safe-area-inset-bottom)' }} />
              <Footer
                parentId="rightColumn"
                onHomeClick={() => console.log('Home clicked')}
                onSearchClick={() => console.log('Search clicked')}
                onFavoriteClick={() => console.log('Favorite clicked')}
                onProfileClick={() => console.log('Profile clicked')}
                onSettingsClick={() => console.log('Settings clicked')}
              />
            </div>
          </div>
        </div>
      </div>
  );
}