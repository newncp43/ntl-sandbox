"use client";

import { useState, useRef, useEffect } from "react";
import { BellIcon as BellIconOutline } from '@heroicons/react/24/outline';
import { BellIcon, PhoneIcon, ArrowPathIcon, ArrowPathRoundedSquareIcon, XMarkIcon, MegaphoneIcon, ExclamationTriangleIcon, ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/solid';
import { Notification } from '@/app/notifications/types/notification';
import { getNotifications } from '../lib/api';
import { useWebSocket } from '../lib/websocket';
import { timeAgo } from '../lib/utils/date';


const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationContainerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState("");
  const maxItemsToShow = 5;

  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const newNotification = useWebSocket();

  // ลบ mock data allNotifications ทิ้งไปเลย

  // useEffect สำหรับโหลดข้อมูลเริ่มต้น
  useEffect(() => {
    const fetchInitialNotifications = async () => {
      setIsLoading(true);
      try {
        const data = await getNotifications("user1", 1);
        setNotifications(data !== null ? data : []);
        if (data && data.length < maxItemsToShow) {
          setHasMore(false);
        }
      } catch (error) {
        console.error('Error fetching initial notifications:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInitialNotifications();
  }, []);

    useEffect(() => {

    if (isOpen && notificationContainerRef.current) {

      const { scrollHeight } = notificationContainerRef.current;

      console.log('Scroll Height:', scrollHeight);

      setContainerHeight(scrollHeight.toString());

    }



  

  }, [isOpen]);

  // useEffect สำหรับ WebSocket
  useEffect(() => {
    if (newNotification) {
      setNotifications((prevNotifications) => [newNotification, ...prevNotifications]);
    }
  }, [newNotification]);

  // useEffect สำหรับ Debugging
  useEffect(() => {
    console.log('Updated notifications:', notifications);
  }, [notifications]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };



  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // ฟังก์ชันสำหรับดึงข้อมูลเพิ่ม
  const fetchMoreNotifications = async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    try {
      const nextPage = page + 1;
      const newNotifications = await getNotifications("user1", nextPage);
      setNotifications(prev => [...prev, ...newNotifications]);
      setPage(nextPage);

      if (newNotifications.length < maxItemsToShow) {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error fetching more notifications:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "New": return <BellIcon className="w-4 h-4" />;
      case "Follow": return <PhoneIcon className="w-4 h-4" />;
      case "Return": return <ArrowPathIcon className="w-4 h-4" />;
      case "Book": return <MegaphoneIcon className="w-4 h-4" />;
      case "Delete": return <ExclamationTriangleIcon className="w-4 h-4" />;
      case "Cancel": return <XMarkIcon className="w-4 h-4" />;
      case "Hot lead": return <ExclamationTriangleIcon className="w-4 h-4" />;
      case "Auto assign": return <ArrowPathIcon className="w-4 h-4" />;
      case "Assign lead": return <ArrowPathRoundedSquareIcon className="w-4 h-4" />;
      case "Remark": return <ChatBubbleOvalLeftEllipsisIcon className="w-4 h-4" />;
      default: return null;
    }
  };
  
  const filteredNotifications = activeTab === "important" 
    ? notifications.filter(item => item.bIsImportant)
    : notifications;
  
  const numberNotification = filteredNotifications.filter(item => !item.bRead).length;


  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className={`relative inline-flex items-center text-sm font-medium text-center p-2 rounded-lg ${isOpen ? "text-[#4F79F6] bg-[#E9EFFD]": "text-[#404954] bg-[#F8F9FA]" } `}
      >
        <BellIconOutline className="w-5 h-5" />
        {
          numberNotification > 0 && (
              <div className="absolute w-4 h-4 flex items-center justify-center bg-[#EF3A4D] border-2 border-white rounded-full -top-0.5 right-0.5 dark:border-gray-900">
                <span className="text-[10px] text-white font-semibold">{numberNotification}</span>
              </div>
          )
        }
        
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 z-50 w-80 max-w-sm bg-white rounded-lg shadow-lg">
          <div className="flex items-center justify-between px-4 py-2 font-bold text-xl text-[#1B222B] rounded-t-lg">
            <span>การแจ้งเตือน</span>
            {
              numberNotification > 0 && (
                 <button className="text-sm text-[#4F79F6] hover:underline">อ่านแล้วทั้งหมด</button>
              )
            }
           
          </div>
          
          <div className="flex gap-2 justify-around px-2 pt-2 text-sm font-medium">
            <button 
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1 w-full ${activeTab === "all" ? "text-[#4F79F6] border-[#4F79F6] border-b-2" : "text-[#BFC7CF] border-[#EAECEE] border-b-2"}`}
            >
              ทั้งหมด
            </button>
            <button 
              onClick={() => setActiveTab("important")}
              className={`px-3 py-1 w-full ${activeTab === "important" ? "text-[#4F79F6] border-[#4F79F6] border-b-2" : "text-[#BFC7CF] border-[#EAECEE] border-b-2"}`}
            >
              สำคัญ
            </button>
          </div>

          <div 
            className={`overflow-y-auto notification-container max-h-96`}
            ref={notificationContainerRef}
          >
            {filteredNotifications.map((item, index) => (
              <div key={item.id} className="border-b last:border-b-0 border-[#EAECEE]">
                <a href="#" className={`flex px-2 py-2 items-start my-1 mx-2 rounded-sm ${!item.bRead && "bg-[#E9EFFD]"}`}>
                  <div className="flex-shrink-0 pt-1">
                    {getIconForType(item.sType)}
                  </div>
                  <div className="w-full ps-3">
                    <div className="text-gray-500 text-sm mb-1.5 leading-tight">
                      <span className="font-medium text-[#404954]">{item.sMessage}</span>
                    </div>
                    <div className="text-xs text-[#777E88]">{timeAgo(item.dCreatedAt)}</div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {hasMore && (
            <button onClick={fetchMoreNotifications} disabled={isLoading}
            className="flex py-2 text-sm font-medium text-center text-[#4F79F6] w-full mx-2 justify-center"
            >
              {isLoading ? 'กำลังโหลด...' : 'ดูเพิ่มเติม'}
            </button>
          )}
          
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;