'use client';
import React, { useState, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface DropdownProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  titleClassName?: string;
  contentClassName?: string;
  iconColor?: string;
}

const CustomDropdown: React.FC<DropdownProps> = ({
  title,
  children,
  defaultOpen = false,
  className = '',
  titleClassName = '',
  contentClassName = '',
  iconColor = 'text-gray-600'
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`border border-gray-200 rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <button
        onClick={toggleDropdown}
        className={`w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset ${titleClassName}`}
      >
        <span className="font-medium text-left">{title}</span>
        <ChevronDown 
          className={`h-5 w-5 transition-transform duration-200 ${iconColor} ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      
      {/* Content */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className={`p-4 bg-white ${contentClassName}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default CustomDropdown;

// Example usage component
export const DropdownExample: React.FC = () => {
  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-6">Custom Dropdown Examples</h1>
      
      {/* Basic Dropdown */}
      <CustomDropdown title="Basic Information">
        <p className="text-gray-700">
          This is a basic dropdown with some content inside. You can put any React elements here.
        </p>
      </CustomDropdown>

      {/* Dropdown with default open */}
      <CustomDropdown title="Advanced Settings" defaultOpen={true}>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Setting 1
            </label>
            <input
              type="text"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Setting 2
            </label>
            <select className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option>Option 1</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
          </div>
        </div>
      </CustomDropdown>

      {/* Custom styled dropdown */}
      <CustomDropdown 
        title="Custom Styled"
        className="border-blue-200"
        titleClassName="bg-blue-50 hover:bg-blue-100 text-blue-900"
        contentClassName="bg-blue-50"
        iconColor="text-blue-600"
      >
        <div className="text-blue-800">
          <h3 className="font-semibold mb-2">Custom Content</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Feature 1</li>
            <li>Feature 2</li>
            <li>Feature 3</li>
          </ul>
        </div>
      </CustomDropdown>
    </div>
  );
};