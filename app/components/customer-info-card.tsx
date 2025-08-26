import React from 'react';
import { User, Edit, Phone, MessageCircle, ChevronDown } from 'lucide-react';

// Customer Info Card Component
interface CustomerData {
  leadId: string;
  oppId: string;
  name: string;
  type: string;
  prefix: string;
  phone: string;
  address: string;
  occupation: string;
  facebook: string;
  line: string;
  bucket: string;
  pdpaConsent: boolean;
}

interface CustomerInfoCardProps {
  customer: CustomerData;
}

const CustomerInfoCard: React.FC<CustomerInfoCardProps> = ({ customer }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header with Lead ID and OPP ID */}
      <div className="flex gap-4 mb-6">
        <div className="bg-blue-50 px-3 py-1 rounded-md">
          <span className="text-blue-600 text-sm font-medium">
            Lead ID : {customer.leadId}
          </span>
        </div>
        <div className="bg-blue-50 px-3 py-1 rounded-md">
          <span className="text-blue-600 text-sm font-medium">
            OPP ID : {customer.oppId}
          </span>
        </div>
      </div>

      {/* Customer Name Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{customer.name}</h2>
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Edit className="w-5 h-5" />
        </button>
      </div>

      {/* Customer Details */}
      <div className="space-y-4">
        {/* Type */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Type</span>
          <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-sm font-medium">
            {customer.type}
          </span>
        </div>

        {/* Prefix */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">ชื่อเล่น</span>
          <span className="text-gray-900 font-medium">{customer.prefix}</span>
        </div>

        {/* Phone */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">เบอร์ติดต่อ</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <Phone className="w-3 h-3 text-white" />
            </div>
            <span className="text-blue-600 font-medium">{customer.phone}</span>
          </div>
        </div>

        {/* Address */}
        <div className="flex justify-between items-start">
          <span className="text-gray-600">ที่อยู่</span>
          <div className="text-right max-w-xs">
            <span className="text-gray-900 ml-1">{customer.address}</span>
          </div>
        </div>

        {/* Occupation */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">อาชีพ</span>
          <span className="text-gray-900 font-medium">{customer.occupation}</span>
        </div>

        {/* Facebook */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Facebook</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <MessageCircle className="w-3 h-3 text-white" />
            </div>
            <span className="text-blue-600 font-medium">{customer.facebook}</span>
          </div>
        </div>

        {/* Line */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Line</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <MessageCircle className="w-3 h-3 text-white" />
            </div>
            <span className="text-green-600 font-medium">{customer.line}</span>
          </div>
        </div>

        {/* Bucket */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Bucket ที่แย่ที่สุด</span>
          <span className="text-gray-900">{customer.bucket}</span>
        </div>

        {/* PDPA Consent */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">นโยบายความเป็นส่วนตัว</span>
          {customer.pdpaConsent ? (
            <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-sm font-medium">
              ผ่านขั้นตอน PDPA แล้ว
            </span>
          ) : (
            <span className="text-red-600 bg-red-50 px-2 py-1 rounded text-sm font-medium">
              ยังไม่ผ่าน PDPA
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 space-y-3">
        <button className="w-full bg-blue-50 text-blue-600 border border-blue-200 rounded-lg py-3 font-medium hover:bg-blue-100 transition-colors">
          Privacy Notice
        </button>
        
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-blue-50 text-blue-600 border border-blue-200 rounded-lg py-3 font-medium hover:bg-blue-100 transition-colors">
            เลือก OPP ID
          </button>
          <button className="bg-blue-50 text-blue-600 border border-blue-200 rounded-lg py-3 font-medium hover:bg-blue-100 transition-colors">
            ดูประวัติติดตาม
          </button>
        </div>
      </div>

      {/* Notes Section */}
      <div className="mt-6 border-t pt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Edit className="w-4 h-4 text-blue-600" />
            <span className="text-gray-900 font-medium">หมายเหตุ</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1 text-gray-400 hover:text-gray-600">
              <Edit className="w-4 h-4" />
            </button>
            <button className="p-1 text-gray-400 hover:text-gray-600">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-gray-600 text-sm">
          ลูกค้าต้องการยอดขั้นตั้น
        </p>
      </div>
    </div>
  );
};

export default CustomerInfoCard;
export type { CustomerData };