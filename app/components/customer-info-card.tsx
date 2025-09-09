'use client';
import React, { useState } from 'react';
import { User, Edit, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import Image from "next/image";
import { Value } from '@radix-ui/react-select';
import {
  EditOutlined, DownOutlined
} from '@ant-design/icons';

// Customer Info Card Component
interface CustomerData {
  leadId: string;
  oppId: string;
  content: string;
  salesToolType: string;
  name: string;
  type: string;
  prefix: string;
  phone: string;
  phoneNumber: string;
  phoneConfirmed: string;
  address: string;
  occupation: string;
  age: number;
  province: string;
  facebook: string;
  line: string;
  bucket: string;
  pdpaConsent: boolean;
  getRights: boolean;
}

interface CustomerInfoCardProps {
  customer: CustomerData;
}

const CustomerInfoCard: React.FC<CustomerInfoCardProps> = ({ customer }) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);
  async function copyToClipboard (field: string, value: string){
    try {
      await navigator.clipboard.writeText(value);
      setIsCopied(true); // Set state to indicate success
      console.log('isCopied : ', isCopied)
      setTimeout(() => { /*setIsCopied(false)*/ }, 2000); // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };
  return (
    <div>
      <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-4 pt-5'>
      {/* Header with Lead ID and OPP ID */}
      <div className="grid grid-cols-1 mb-2">
        <div className="col-1 inline-flex">
            <span className="items-center text-xs ml-2 mr-2 px-2 py-1 text-blue-500 bg-indigo-50 rounded-full whitespace-nowrap" >Lead ID : {customer.leadId.length > 30 ? customer.leadId.substring(0, 30) + '...' : customer.leadId}</span>
            <Image
                src="/ic-copy.svg"
                className={`${isCopied ? 'bg-linear-to-r' : null}`}
                width={20}
                height={20}
                alt="copy"
                onClick={(value) => copyToClipboard('leadId', customer.leadId)}
            />
        </div>
      </div>
      <div className="grid grid-cols-1 mb-2">
        <div className="col-1 inline-flex">
            <span className="items-center text-xs ml-2 mr-2 px-2 py-1 text-blue-500 bg-indigo-50 rounded-full whitespace-nowrap" >OPP ID : {customer.oppId.length  > 30 ? customer.oppId.substring(0, 30) + '...' : customer.oppId}</span>
            <Image
                src="/ic-copy.svg"
                className={`${isCopied ? 'bg-linear-to-r' : null}`}
                width={20}
                height={20}
                alt="copy"
                onClick={(value) => copyToClipboard('oppId', customer.oppId)}
            />
        </div>
      </div>
     
      <div className="grid grid-cols-1 mb-2">
        <div className="col-1">
            <span className="inline-flex text-xs items-center ml-2 mr-2 px-2 py-1 text-blue-500 bg-indigo-50 rounded-full whitespace-nowrap" >Content : {customer.content.length  > 30 ? customer.content.substring(0, 30) + '...' : customer.content}</span>
        </div>
      </div>

      <hr className='mt-2 mb-2 border border-gray-200'></hr>

      {/* Customer Name Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Image src="/Avatar.svg" width={40} height={40} alt="user" />
          <h2 className="text-sm pl-2 font-semibold text-gray-700">{customer.name}</h2>
        </div>
        
        <Image src="/Frame.svg" width={35} height={35} alt="edit" />
      </div>

      {/* Customer Details */}
      <div className="space-y-4">
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">สิทธิ์ที่ได้รับ</span>
          </div>
          <div className="col-2 text-right">
            <span className="items-center px-2 py-1 text-white bg-blue-500 rounded-full font-bold text-sm">Top up + Revolving</span>
          </div>
        </div>
        {/* Type */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">Type</span>
          </div>
          <div className="col-2 text-right">
            <span className="items-center px-2 py-1 bg-yellow-50 text-yellow-500 rounded-full font-bold text-sm">{customer.type}</span>
          </div>
        </div>

        {/* Prefix */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">ชื่อเล่น</span>
          </div>
          <div className="col-2 text-right">
            <span className="text-gray-700 font-bold text-sm">{customer.prefix}</span>
          </div>
        </div>

        {/* Phone */}
        <div className="flex justify-between items-center">
          <span className="text-gray-500 text-sm">เบอร์ติดต่อ</span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <Image src="/Phone.svg" width={30} height={30} alt="phone" />
            </div>
            <span className="text-gray-700 font-bold text-sm">{customer.phone}</span>
          </div>
        </div>

        {/* Address */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">ที่อยู่</span>
          </div>
          <div className="col-2 text-right">
            <span className="text-gray-700 font-bold text-sm">{customer.address}</span>
          </div>
        </div>

        {/* Occupation */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">อาชีพ</span>
          </div>
          <div className="col-2 text-right">
            <span className="text-gray-700 font-bold text-sm">{customer.occupation}</span>
          </div>
        </div>

        {/* Facebook */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">Facebook</span>
          </div>
          <div className="col-2 text-right">
            <span className="text-gray-700 font-bold text-sm">{customer.facebook}</span>
          </div>
        </div>

        {/* Line */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">Line</span>
          </div>
          <div className="col-2 text-right">
            <span className="text-gray-700 font-bold text-sm">{customer.line}</span>
          </div>
        </div>

        {/* Bucket */}
        <div className="grid grid-cols-2 text-sm">
          <div className="col-1">
            <span className="text-gray-500">Bucket dpd</span>
          </div>
          <div className="col-2 text-right">
            <span className="text-gray-700 font-bold text-sm">{customer.bucket}</span>
          </div>
        </div>

        {/* B score */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">B score</span>
          </div>
          <div className="col-2 text-right">
            <span className="text-gray-700 font-bold text-sm">{customer.bucket}</span>
          </div>
        </div>

        {/* PDPA Consent */}
        <div className="grid grid-cols-2">
          <div className="col-1">
            <span className="text-gray-500 text-sm">นโยบายความเป็นส่วนตัว</span>
          </div>
          <div className="col-2 text-right">
            {customer.pdpaConsent ? (
              <span className="text-green-600 bg-green-100 px-2 py-1 rounded-full font-bold text-sm">
                ผ่านขั้นตอน PDPA แล้ว
              </span>
            ) : (
              <span className="text-red-600 bg-red-100 px-2 py-1 rounded-full font-bold text-sm">
                ยังไม่ผ่าน PDPA
              </span>
            )}
          </div>
        </div>
      </div>

      
      </div>

      <div className=''>
        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          <button className="w-full text-blue-500 border border-blue-500 rounded-lg py-3 hover:bg-blue-100 transition-colors font-bold text-sm">
            Privacy Notice
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <button className="w-full text-blue-500 border border-blue-500 rounded-lg py-3 hover:bg-blue-100 transition-colors font-bold text-sm">
              เลือก OPP ID
            </button>
            <button className="w-full text-blue-500 border border-blue-500 rounded-lg py-3 hover:bg-blue-100 transition-colors font-bold text-sm">
              ดูประวัติติดตาม
            </button>
          </div>
        </div>
        {/* Notes Section */}
        <div className="mt-6 p-4 bg-indigo-50 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Image src="/Icon front.svg" width={25} height={25} alt="front" />
              <span className="text-gray-700 font-bold text-sm">หมายเหตุ</span>
            </div>

            <div className="flex items-center gap-2">
              {/* <Image src="/Icon Frame.svg" width={25} height={25} alt="front" /> */}
              <button className="p-1 text-blue-500 hover:text-gray-600">
                <EditOutlined style={{ fontSize: '20px'}} />
              </button>
              <button className="p-1 text-blue-500 hover:text-gray-600">
                <DownOutlined style={{ fontSize: '20px'}} />
                {/* <ChevronDown className="w-5 h-5" /> */}
              </button>
            </div>

          </div>
          <p className="text-neutral-800">
            ลูกค้าต้องการยอดขั้นตั้น
          </p>
        </div>
      </div>
      
    </div>
    
  );
};

export default CustomerInfoCard;
export type { CustomerData };