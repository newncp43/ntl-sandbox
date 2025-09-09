"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import MyWork from "./MyWork";
import NewMessages from "./NewMessages"; 

interface ChatMessageProps {
  message?: string;
  isOnline?: boolean;
  onMinimize?: () => void;
  onClose?: () => void;
  showHintPanel?: boolean;
  isExpanded?: boolean;
  onExpand?: () => void;
}

interface MyWorkItem {
  id: string;
  title: string;
  subtitle?: string;
  infoCols: { label: string; value: string }[]; 
}

interface StatusOption {
  id: string;
  label: string;
  color: string;
  isOnline: boolean;
}

const STATUS_OPTIONS: StatusOption[] = [
  { id: "available", label: "Available", color: "#00BC4E", isOnline: true },
  { id: "busy", label: "Busy", color: "#FF6B35", isOnline: true },
  { id: "offline", label: "Offline", color: "#999999", isOnline: false },
];

const MOCK_MYWORK: MyWorkItem[] = [
  {
    id: "1",
    title: "Inspect cabin A320 - Interior Cleaning",
    subtitle: "Due: Sep 03, 2025 • Priority: High",
    infoCols: [
      { label: "Flight", value: "TG102" },
      { label: "Bay", value: "B3" },
      { label: "Shift", value: "Night" },
    ],
  },
  {
    id: "2",
    title: "Replace safety cards - A330",
    subtitle: "Due: Sep 04, 2025 • Priority: Medium",
    infoCols: [
      { label: "Flight", value: "TG221" },
      { label: "Bay", value: "B1" },
      { label: "Shift", value: "Day" },
    ],
  },
  {
    id: "3",
    title: "Deep clean lavatory - B737",
    subtitle: "Due: Sep 05, 2025 • Priority: Low",
    infoCols: [
      { label: "Flight", value: "TG330" },
      { label: "Bay", value: "B2" },
      { label: "Shift", value: "Night" },
    ],
  },
];

const ChatMessage: React.FC<ChatMessageProps> = ({
  message = "Your text",
  isOnline = true,
  onMinimize,
  onClose,
  showHintPanel = false,
  isExpanded = false,
  onExpand,
}) => {
  const [activeTab, setActiveTab] = useState<"new" | "mywork">("new");
  const [myWorkItems] = useState<MyWorkItem[]>(MOCK_MYWORK);
  const [currentStatus, setCurrentStatus] = useState<StatusOption>(STATUS_OPTIONS[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleStatusChange = (status: StatusOption) => {
    setCurrentStatus(status);
    setShowDropdown(false);
  };

  return (
      <div className={`fixed bottom-0 left-0 right-0 w-full z-50 flex justify-start pl-1 pb-1 ${!isExpanded ? 'bg-white' : ''}`}>
      <div
        className={`${
          isExpanded ? "w-96 h-[570px]" : "w-96 h-10"
        } flex flex-col items-start p-0 gap-2 bg-white border border-gray-100 rounded-lg transition-all duration-300`}
      >
        <div
          className={`flex flex-col items-start p-0 w-96 ${
            isExpanded ? "h-18" : "h-10"
          } flex-none order-0 self-stretch`}
        >
          <div
            className={`flex flex-col justify-center items-start px-4 py-2.5 gap-1 w-96 ${
              isExpanded ? "h-18" : "h-10"
            } flex-none order-0 self-stretch rounded-lg cursor-pointer`}
            style={{ backgroundColor: "#4F6BF6" }}
            onClick={onExpand}
          >
            <div className="flex flex-row items-center p-0 gap-1 w-88 h-7 flex-none order-0 self-stretch">
              <div
                className="h-7 flex items-center text-white justify-start"
                style={{
                  fontFamily: "Noto Sans Thai, sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  lineHeight: "27px",
                }}
              >
                {message}
              </div>

              {!isExpanded && (
                <div className="flex flex-row items-center ml-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-white mr-1"
                    style={{
                      backgroundColor: currentStatus.color,
                    }}
                  />
                  <span
                    className="text-xs text-white"
                    style={{ fontFamily: "Noto Sans Thai, sans-serif" }}
                  >
                    ({currentStatus.label})
                  </span>
                </div>
              )}

              <div className="flex-1" />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMinimize?.();
                }}
                className="w-6 h-6 flex-none order-1 flex items-center justify-center"
              >
                <div
                  className="w-4 h-0.5"
                  style={{ backgroundColor: "#FFFFFF" }}
                />
              </button>

              {/* Close Button (Hidden by default) */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose?.();
                }}
                className="hidden w-5 h-5 flex-none order-2 flex flex-row items-center p-1.25 gap-2.5"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M1 1L9 9M9 1L1 9"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Second Row for expanded state */}
            {isExpanded && (
              <div className="flex flex-row items-center p-0 gap-2 w-88 h-5.25 flex-none order-1 self-stretch">
                {/* Status Frame with Dropdown */}
                <div className="relative flex flex-row items-center p-0 gap-1.5 w-15.25 h-5.25 flex-none order-0" ref={dropdownRef}>
                  {/* Status Dot */}
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-none order-1 border border-white"
                    style={{
                      backgroundColor: currentStatus.color,
                    }}
                  />
                  
                  <button
                    className="w-15 h-5.25 flex-none order-2 flex items-center text-white cursor-pointer hover:opacity-80"
                    style={{
                      fontFamily: "Noto Sans Thai, sans-serif",
                      fontWeight: 400,
                      fontSize: "14px",
                      lineHeight: "21px",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDropdown(!showDropdown);
                    }}
                  >
                    ({currentStatus.label})
                  </button>

                  {/* Dropdown Menu */}
                  {showDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[120px]">
                      {STATUS_OPTIONS.map((status) => (
                        <button
                          key={status.id}
                          className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center gap-2 first:rounded-t-lg last:rounded-b-lg"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusChange(status);
                          }}
                        >
                          <div
                            className="w-2.5 h-2.5 rounded-full border"
                            style={{
                              backgroundColor: status.color,
                              borderColor: status.color,
                            }}
                          />
                          <span
                            className="text-sm"
                            style={{
                              fontFamily: "Noto Sans Thai, sans-serif",
                              color: "#333333",
                            }}
                          >
                            {status.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Arrow Down Icon */}
                <button className="w-4 h-4 flex-none order-1 flex items-center justify-center ml-4">
                  <svg width="8.57" height="4.29" viewBox="0 0 9 5" fill="none">
                    <path
                      d="M1 1L4.5 4L8 1"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {isExpanded && (
          <>
            <div className="flex flex-col items-start p-0 gap-2 w-96 h-10 bg-white flex-none order-1">
              <div className="flex flex-row items-center px-4 py-0 gap-1 w-96 h-10 bg-white flex-none order-0">
                <div className="flex flex-row items-center p-0 w-43.5 h-10 flex-none order-0 flex-grow">
                  <button
                    className={`flex flex-row justify-center items-center px-1 py-3 gap-2 w-43.5 h-10 flex-none order-0 flex-grow border-b-2 ${
                      activeTab === "new"
                        ? ""
                        : "border-b border-b-[#BFC7CF]"
                    }`}
                    style={{
                      borderBottomColor:
                        activeTab === "new" ? "#4F79F6" : "#BFC7CF",
                    }}
                    onClick={() => setActiveTab("new")}
                  >
                    <div
                      className="w-13.25 h-5.25 flex-none order-1 flex items-center"
                      style={{
                        fontFamily: "Noto Sans Thai, sans-serif",
                        fontWeight: 700,
                        fontSize: "14px",
                        lineHeight: "21px",
                        color: activeTab === "new" ? "#4F79F6" : "#9F9F9F",
                      }}
                    >
                      New (5)
                    </div>
                  </button>
                </div>
                <div className="flex flex-row items-center p-0 w-43.5 h-10 flex-none order-1 flex-grow">
                  <button
                    className={`flex flex-row justify-center items-center px-1 py-0 gap-2 w-43.5 h-10 flex-none order-0 flex-grow border-b ${
                      activeTab === "mywork"
                        ? "border-b-2"
                        : ""
                    }`}
                    style={{
                      borderBottomColor:
                        activeTab === "mywork" ? "#4F79F6" : "#BFC7CF",
                    }}
                    onClick={() => setActiveTab("mywork")}
                  >
                    <div
                      className="w-20.75 h-5.25 flex-none order-1 flex items-center"
                      style={{
                        fontFamily: "Noto Sans Thai, sans-serif",
                        fontWeight: 700,
                        fontSize: "14px",
                        lineHeight: "21px",
                        color: activeTab === "mywork" ? "#4F79F6" : "#9F9F9F",
                      }}
                    >
                      My Work ({myWorkItems.length})
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === "new" ? (
              <div className="flex flex-col p-0 w-96 h-[442px] bg-white rounded-lg flex-none order-2 self-stretch flex-grow">
                <NewMessages 
                  onMessageClick={(messageId) => {
                    console.log('Message clicked:', messageId);
                  }}
                />
              </div>
            ) : (
              <div className="flex flex-col p-3 w-96 h-[442px] bg-white rounded-lg flex-none order-2 self-stretch flex-grow">   
                <div className="">
                  <MyWork
                    title="New (0)"
                    badgeImageSrc="line.svg" 
                    infos={[
                    { label: "Acc Name", value: "mhog" },
                    { label: "Last Msg", value: "Morning" },
                    { label: "Duration", value: "00:00:10" },
                    ]}
                />
                </div>
                <div className="mt-3">
                  <MyWork
                    title="New (3)"
                    badgeImageSrc="line.svg" 
                    infos={[
                    { label: "Acc Name", value: "mhog" },
                    { label: "Last Msg", value: "Morning" },
                    { label: "Duration", value: "00:00:10" },
                    ]}
                />
                </div>
                <div className="mt-3">
                  <MyWork
                    title="New (3)"
                    badgeImageSrc="line.svg" 
                    infos={[
                    { label: "Acc Name", value: "mhog" },
                    { label: "Last Msg", value: "Morning" },
                    { label: "Duration", value: "00:00:10" },
                    ]}
                />
                </div>
                <div className="mt-3">
                  <MyWork
                    title="New (3)"
                    badgeImageSrc="line.svg" 
                    infos={[
                    { label: "Acc Name", value: "mhog" },
                    { label: "Last Msg", value: "Morning" },
                    { label: "Duration", value: "00:00:10" },
                    ]}
                />
                </div>
                
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;