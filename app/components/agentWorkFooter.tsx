'use client';
import Image from "next/image";
import {
  PlusCircleOutlined,
  UserAddOutlined
} from '@ant-design/icons';
import React, { useEffect, useRef, useState, CSSProperties } from 'react';

interface FooterProps {
  parentId?: string;
  onHomeClick?: () => void;
  onSearchClick?: () => void;
  onFavoriteClick?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
}
const agentWorkFooter: React.FC<FooterProps> = ({
  parentId = 'rightColumn',
  onHomeClick = () => console.log('Home clicked'),
  onSearchClick = () => console.log('Search clicked'),
  onFavoriteClick = () => console.log('Favorite clicked'),
  onProfileClick = () => console.log('Profile clicked'),
  onSettingsClick = () => console.log('Settings clicked'),
}) => {
  return (
    <div className="grid grid-cols-5 bg-white">
      <div className="col-1 pr-2">
        <button
          onClick={() => console.log('click')}
          className={`px-4 py-2 w-full font-bold rounded-lg hover:bg-indigo-100 text-blue-500 bg-indigo-50`}
          >
          <UserAddOutlined style={{ fontSize: '20px'}}/>
          Reassign
        </button>
      </div>
      <div className="col-2 pr-2">
        <button
          onClick={() => console.log('click')}
          className={`px-4 py-2 w-full item-center font-bold rounded-lg hover:bg-indigo-100 text-blue-500 bg-indigo-50`}
        >
          <PlusCircleOutlined style={{ fontSize: '20px'}}/>
          เพิ่ม OPP
        </button>
      </div>
      
      <div className="col-3 pr-2">
        <button
          onClick={() => console.log('click')}
          className={`px-8 py-2 w-full font-bold rounded-lg hover:bg-red-600 text-white bg-red-500`}
          >
          ยกเลิกงาน
        </button>
      </div>
      <div className="col-4 pr-2">
        <button
          onClick={() => console.log('click')}
          className={`px-8 py-2 w-full font-bold rounded-lg hover:bg-blue-600 text-white bg-blue-500`}
          >
          ติดตาม
        </button>
      </div>
      <div className="col-5">
        <button
          onClick={() => console.log('click')}
          className={`px-8 py-2 w-full font-bold rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-white bg-blue-500`}
          >
          ส่งสาขา
        </button>
      </div>
    </div>
  );
 }

export default agentWorkFooter;