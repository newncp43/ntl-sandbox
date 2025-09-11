'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { 
  BellIcon, 
  Cog6ToothIcon,
  PhoneIcon,
  MicrophoneIcon
} from '@heroicons/react/24/outline';
import { LogOut } from 'lucide-react';
import NotificationDropdown from '../notifications/components/NotificationDropdown';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [nonVoiceEnabled, setNonVoiceEnabled] = useState(true);

  return (
    <div className={`bg-white border-b border-gray-200 px-6 py-3 ${className} h-[64px]`}>
      <div className="flex items-center justify-between">
        {/* Left Side - Logo (ใช้รูปจาก public/TELESALES.svg) */}
        <div className="flex items-center p-1">
          <div className="relative w-[160px] h-[36px]">
            <Image
              src="/TELESALES.svg"
              alt="TELESALES"
              fill
              style={{ objectFit: 'contain' }}
              priority={true}
            />
          </div>
        </div>

        {/* Right Side - User Controls */}
        <div className="flex items-center space-x-4">
          {/* Voice Toggle */}
          <div className="flex items-center space-x-2 bg-[#F3F6F9] px-2 py-1 rounded-full">
            <span className="text-sm text-[#1B222B] mr-8">Voice</span>
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={voiceEnabled}
                onChange={(e) => setVoiceEnabled(e.target.checked)}
              />
              <div 
                className={`relative w-10 h-6 rounded-full shadow-inner cursor-pointer transition-colors duration-200 ${
                  voiceEnabled ? 'bg-[#44BD85]' : 'bg-gray-300'
                }`}
                onClick={() => setVoiceEnabled(!voiceEnabled)}
              >
                <div 
                  className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 transition-transform duration-200 ${
                    voiceEnabled ? 'translate-x-4' : 'translate-x-1'
                  }`}
                ></div>
              </div>
            </div>
          </div>

          {/* Non-Voice Toggle */}
          <div className="flex items-center space-x-2 bg-[#F3F6F9] px-2 py-1 rounded-full">
            <span className="text-sm text-[#1B222B]">Non-Voice</span>
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={nonVoiceEnabled}
                onChange={(e) => setNonVoiceEnabled(e.target.checked)}
              />
              <div 
                className={`relative w-10 h-6 rounded-full shadow-inner cursor-pointer transition-colors duration-200 ${
                  nonVoiceEnabled ? 'bg-[#44BD85]' : 'bg-gray-300'
                }`}
                onClick={() => setNonVoiceEnabled(!nonVoiceEnabled)}
              >
                <div 
                  className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 transition-transform duration-200 ${
                    nonVoiceEnabled ? 'translate-x-4' : 'translate-x-1'
                  }`}
                ></div>
              </div>
            </div>
          </div>

          {/* User Info (stacked in one column) */}
          <div className="flex flex-col items-end">
            <span className="text-sm text-[#1B222B] font-bold">พงษ์ธเนศ นามสวัสดิ์</span>
            <span className="text-xs text-gray-500">ที่ 123/250</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button className="p-2 text-[#404954] hover:text-gray-600 bg-[#F3F6F9] rounded-md">
              <Image src="/people.svg" alt="User" width={20} height={20} />
            </button>
            {/* <button className="p-2 text-[#404954] hover:text-gray-600 bg-[#F3F6F9] rounded-md">
              <BellIcon className="w-5 h-5" />
            </button> */}
            <NotificationDropdown/>
            <button className="p-2 text-[#404954] hover:text-gray-600 bg-[#F3F6F9] rounded-md">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
