import React from 'react';
import Link from 'next/link';
import { ChevronRight, Smile } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showSmiley?: boolean;
  smileyText?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ 
  items, 
  showSmiley = false, 
  smileyText = "ดีเย่ม" 
}) => {
  return (
    <nav className="flex items-center space-x-2 text-sm" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {item.href && !item.isActive ? (
            <Link 
              href={item.href}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              {item.label}
            </Link>
          ) : (
            <span 
              className={`${
                item.isActive 
                  ? 'text-gray-900 font-medium' 
                  : 'text-gray-600'
              }`}
            >
              {item.label}
            </span>
          )}
          
          {index < items.length - 1 && (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
        </React.Fragment>
      ))}
      
      {showSmiley && (
        <>
          <div className="flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full ml-2">
            <Smile className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-blue-600 font-medium">{smileyText}</span>
        </>
      )}
    </nav>
  );
};

// Example usage component
const BreadcrumbExample: React.FC = () => {
  const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'หน้าหลัก', href: '/' },
    { label: 'Leadlist', href: '/leadlist' },
    { label: 'L1234567890', isActive: true }
  ];

  return (
    <div className="p-6 bg-white">
      <Breadcrumb 
        items={breadcrumbItems}
        showSmiley={true}
        smileyText="ดีเย่ม"
      />
    </div>
  );
};

export default Breadcrumb;
export { BreadcrumbExample };