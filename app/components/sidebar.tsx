'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import {
 HomeIcon,
 ListBulletIcon,
 UserGroupIcon,
 UserIcon,
 DocumentTextIcon,
 ChartBarIcon,
 CogIcon,
 ChatBubbleLeftRightIcon,
 PhoneIcon,
} from '@heroicons/react/24/outline';

interface SidebarProps {
 className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
const router = useRouter();

const menuItems = [
 { icon: ListBulletIcon, label: '', active: false },
 { icon: DocumentTextIcon, label: 'Home', active: false, href: '/' },
 { icon: HomeIcon, label: 'Lead List', active: false, href: '/leadlist' },
 { icon: UserGroupIcon, label: 'Dashboard', active: false, href: '/agentdashboard' },
 { icon: UserIcon, label: 'User Access', active: false, href: '/user-access' },
 { icon: CogIcon, label: 'Agent Profile', active: false, href: '/agent-profile' },
 { icon: DocumentTextIcon, label: 'Admin Script', active: false, href: '/admin-script' },
 { icon: ChartBarIcon, label: 'QA Flow', active: false, href: '/qa-flow' },
 { icon: PhoneIcon, label: 'Noti Center', active: false, href: '/noti-center' },
 { icon: ChatBubbleLeftRightIcon, label: 'Commu Center', active: false, href: '/commu-center' },
];

const handleNavigation = (href?: string) => {
 if (href) {
  router.push(href);
 }
};

return (
 <div className={`w-17 bg-white border-r border-gray-200 flex flex-col py-4 ${className}`}>
  {/* Logo */}
  {/* <div className="mb-8 px-4">
   <div className="flex items-center space-x-3">
    <div className="w-8 h-8 text-gray-500 hover:text-gray-600 hover:bg-gray-50 rounded flex items-center justify-center">
     <ListBulletIcon className="w-5 h-5" />
    </div>
   </div>
  </div> */}

  {/* Menu Items */}
  <nav className="flex flex-col space-y-2 px-4">
   {menuItems.map((item, index) => {
    const Icon = item.icon;
    return (
     <div
      key={index}
      className={`
       flex flex-col items-center justify-center px-3 py-3 rounded-lg cursor-pointer transition-colors
       ${item.active
        ? 'bg-blue-100 text-blue-600'
        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
       }
      `}
      onClick={() => handleNavigation(item.href)}
     >
      <Icon className="w-6 h-6 mb-1" />
      <span className="text-[10px] font-medium text-center leading-tight">{item.label}</span>
     </div>
    );
   })}
  </nav>
 </div>
);
};

export default Sidebar;