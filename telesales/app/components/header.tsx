import React from 'react';
import { 
  BellIcon, 
  Cog6ToothIcon,
  PhoneIcon,
  MicrophoneIcon
} from '@heroicons/react/24/outline';
import { LogOut } from 'lucide-react';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  return (
    <div className={`bg-white border-b border-gray-200 px-6 py-3 ${className}`}>
      <div className="flex items-center justify-between">
        {/* Left Side - Logo */}
        <div className="flex items-center pd-1">
        <h1 className="text-3xl font-bold tracking-wide">
            <span className="text-blue-600">T</span>
            <span className="text-black">ELESALES</span>
          </h1>
        </div>

        {/* Center - Phone Controls */}
        {/* <div className="flex items-center space-x-4">
          <div className="flex items-center bg-black text-white px-4 py-2 rounded space-x-2">
            <span className="text-orange-400">📞 doozoda</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm">Status:</span>
              <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">READY</span>
              <PhoneIcon className="w-4 h-4" />
              <span className="text-xs">xxxx3619</span>
            </div>
            <div className="flex space-x-1">
              <button className="bg-blue-500 px-2 py-1 rounded text-xs">LM</button>
              <button className="bg-green-500 px-2 py-1 rounded text-xs">PH</button>
              <button className="bg-yellow-500 px-2 py-1 rounded text-xs">VC</button>
              <button className="bg-orange-500 px-2 py-1 rounded text-xs">M</button>
            </div>
            <button className="bg-red-500 px-3 py-1 rounded text-xs">HANG UP</button>
            <div className="flex items-center space-x-1">
              <span className="text-xs">Phone State:</span>
              <span className="text-green-400 text-xs">ACTIVE</span>
              <span className="text-xs">00:00:26</span>
              <span className="text-xs">ID: 7156500</span>
            </div>
            <div className="flex space-x-1">
              <div className="w-4 h-4 bg-yellow-400 rounded"></div>
              <div className="w-4 h-4 bg-orange-400 rounded"></div>
              <div className="w-4 h-4 bg-green-400 rounded"></div>
            </div>
          </div>
        </div> */}

        {/* Right Side - User Controls */}
        <div className="flex items-center space-x-4">
          {/* Voice Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm">Voice</span>
            <div className="relative">
              <input type="checkbox" className="sr-only" defaultChecked />
              <div className="w-10 h-6 bg-green-400 rounded-full shadow-inner"></div>
              <div className="absolute w-4 h-4 bg-white rounded-full shadow top-1 right-1 transition-transform"></div>
            </div>
          </div>

          {/* Non-Voice Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm">Non-Voice</span>
            <div className="relative">
              <input type="checkbox" className="sr-only" defaultChecked />
              <div className="w-10 h-6 bg-green-400 rounded-full shadow-inner"></div>
              <div className="absolute w-4 h-4 bg-white rounded-full shadow top-1 right-1 transition-transform"></div>
            </div>
          </div>

          {/* User Info */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Marisa Sannarong</span>
            <span className="text-xs text-gray-500">ก 123/250</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <Cog6ToothIcon className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <BellIcon className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;