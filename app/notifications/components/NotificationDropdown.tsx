"use client";

import { useState, useRef, useEffect } from "react";
import { BellIcon as BellIconOutline } from '@heroicons/react/24/outline';
import { BellIcon, PhoneIcon, ArrowPathIcon, ArrowPathRoundedSquareIcon, XMarkIcon, MegaphoneIcon, ExclamationTriangleIcon, ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/solid';
import { Notification } from '@/app/notifications/types/notification';
import { getNotifications, markAllAsRead, markAsRead } from '../lib/api';
import { useWebSocket } from '../lib/websocket';
import { timeAgo } from '../lib/utils/date';


const NotificationDropdown = () => {
  const userId = 'CF33159'
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationContainerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState<number>(0);
  const maxItemsToShow = 5;

  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const newNotification = useWebSocket(userId);



  // ลบ mock data allNotifications ทิ้งไปเลย

  // useEffect สำหรับโหลดข้อมูลเริ่มต้น
  useEffect(() => {
    const fetchInitialNotifications = async () => {
      setIsLoading(true);
      try {
        const data = await getNotifications(userId, 1);
        if (data.status === 'success') {
          setUnreadCount(data.unread_count ?? 0);
          setNotifications(data.data ?? []);
          if (data.data && data.data.length < maxItemsToShow) {
            setHasMore(false);
          }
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

      setContainerHeight(scrollHeight);

    }
  }, [isOpen]);

  // useEffect สำหรับ WebSocket
  useEffect(() => {
    if (newNotification) {
      if (notifications.length === maxItemsToShow) {
        notifications.pop(); // ลบรายการสุดท้ายถ้าถึงขีดจำกัด
      }
      setUnreadCount((prevCount) => prevCount + 1);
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
    setTimeout(async () => {
    try {
      const nextPage = page + 1;
      const newNotifications = await getNotifications(userId, nextPage);
      // console.error('Error fetching more notifications:', newNotifications);
      if (newNotifications.status === 'success') {
        if (newNotifications.data && newNotifications.data.length > 0) {
            setNotifications(prev => [...prev, ...(newNotifications.data ?? [])]);
            setPage(nextPage);

            if (newNotifications.data.length < maxItemsToShow) {
              setHasMore(false);
            }
        }  else {
          setHasMore(false);
        }
      } 
      
      
    } catch (error) {
      console.error('Error fetching more notifications:', error);
    } finally {
      setIsLoading(false);
    }
  }, 1000); // หน่วงเวลา 50 มิลลิวินาที
  };

  const handleMarkAllAsRead = async () => {
    await markAllAsRead(userId);
    setNotifications(notifications.map(n => ({ ...n, bIsRead: true })));
    setUnreadCount(0);
  };
  const handleNotificationClick = async (notification: Notification) => {
    await markAsRead(notification.id);
    setNotifications(prevNotifications => 
        prevNotifications.map(n => 
            n.id === notification.id ? { ...n, bIsRead: true } : n
        )
    );
    setUnreadCount((prevCount) => prevCount - 1);
  }

  const getIconForType = (type: string, isRead: boolean) => {
    switch (type) {
      case "New": return <BellIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Follow": return <PhoneIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Return": return <ArrowPathIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Book": return <MegaphoneIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Delete": return <ExclamationTriangleIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Cancel": return <XMarkIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Hot lead": return <ExclamationTriangleIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Auto assign": return <ArrowPathIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Assign lead": return <ArrowPathRoundedSquareIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      case "Remark": return <ChatBubbleOvalLeftEllipsisIcon className={`w-4 h-4 ${isRead ? 'text-[#404954]' : 'text-[#4F79F6]'}`} />;
      default: return null;
    }
  };
  
  const filteredNotifications = activeTab === "important" 
    ? notifications.filter(item => item.bIsImportant)
    : notifications;
  
  const numberNotification = filteredNotifications.filter(item => !item.bIsRead).length;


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
                <span className="text-[10px] text-white font-semibold">{unreadCount}</span>
              </div>
          )
        }
        
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 w-80 mt-5 max-w-sm bg-white rounded-lg shadow-xl">
            <div className="flex items-center justify-between px-4 py-2 font-bold text-xl text-[#1B222B] rounded-t-lg">
              <span>การแจ้งเตือน ({unreadCount})</span>
              {
                unreadCount > 0 && (
                  <button className="text-sm text-[#4F79F6] hover:underline" onClick={handleMarkAllAsRead}>อ่านแล้วทั้งหมด</button>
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
              className={`overflow-y-auto notification-container max-h-100`}
              ref={notificationContainerRef}
            >
              {
                filteredNotifications.length > 0 ? (
                  filteredNotifications.map((item) => (
                    <div key={item.id} className="border-b last:border-b-0 border-[#EAECEE]" onClick={() => handleNotificationClick(item)}>
                      <a href="#" className={`flex px-2 py-2 items-start my-1 mx-2 rounded-sm ${!item.bIsRead && "bg-[#E9EFFD]"}`}>
                        <div className="flex-shrink-0 pt-1">
                          {getIconForType(item.sType, item.bIsRead)}
                        </div>
                        <div className="w-full ps-3">
                          <div className="text-gray-500 text-sm mb-1.5 leading-tight">
                            <span className="font-medium text-[#404954]">{item.sMessage}</span>
                          </div>
                          <div className="text-xs text-[#777E88]">{timeAgo(item.dCreatedate)}</div>
                        </div>
                      </a>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-gray-500">
                    <span>ไม่มีการแจ้งเตือน</span>
                  </div>
                )
              }
            </div>


            {hasMore && filteredNotifications.length > 0 && (
              <button onClick={fetchMoreNotifications} disabled={isLoading}
              className="flex py-2 text-sm font-medium text-center text-[#4F79F6] w-full mx-2 justify-center"
              >
                {isLoading ? (
                  <div role="status">
                    <svg aria-hidden="true" className="w-4 h-4 text-gray-200 animate-spin dark:text-gray-600 fill-[#4F79F6]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                    <span className="sr-only">Loading...</span>
                  </div>
                ) : 'ดูเพิ่มเติม'}
              </button>
            )}
            
          </div>

      )}
    </div>
  );
};

export default NotificationDropdown;