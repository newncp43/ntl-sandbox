"use client";
import React, { useState } from "react";
import Image from "next/image";
import MyWork from "./MyWork";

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
  infoCols: { label: string; value: string }[]; // up to 3 cols
}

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

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full z-50 flex justify-start pl-1 pb-1">
      {/* Chat Container */}
      <div
        className={`${
          isExpanded ? "w-96 h-[570px]" : "w-96 h-10"
        } flex flex-col items-start p-0 gap-2 bg-white border border-gray-100 rounded-lg transition-all duration-300`}
      >
        {/* Frame 1000004288 */}
        <div
          className={`flex flex-col items-start p-0 w-96 ${
            isExpanded ? "h-18" : "h-10"
          } flex-none order-0 self-stretch`}
        >
          {/* Agent Message */}
          <div
            className={`flex flex-col justify-center items-start px-4 py-2.5 gap-1 w-96 ${
              isExpanded ? "h-18" : "h-10"
            } flex-none order-0 self-stretch rounded-lg cursor-pointer`}
            style={{ backgroundColor: "#4F6BF6" }}
            onClick={onExpand}
          >
            {/* Frame 1000002880 */}
            <div className="flex flex-row items-center p-0 gap-1 w-88 h-7 flex-none order-0 self-stretch">
              {/* Main Message Text (ชิดซ้าย) */}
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

              {/* สถานะ (dot + ข้อความ) อยู่ติดขวาของข้อความ */}
              {!isExpanded && (
                <div className="flex flex-row items-center ml-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-white mr-1"
                    style={{
                      backgroundColor: isOnline ? "#00BC4E" : "#999999",
                    }}
                  />
                  <span
                    className="text-xs text-white"
                    style={{ fontFamily: "Noto Sans Thai, sans-serif" }}
                  >
                    {isOnline ? "(Available)" : "offline"}
                  </span>
                </div>
              )}

              {/* Spacer เพื่อดันปุ่ม minimize ไปขวาสุด */}
              <div className="flex-1" />

              {/* Minimize Button (ชิดขวา) */}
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
                {/* Status Frame */}
                <div className="flex flex-row items-center p-0 gap-1.5 w-15.25 h-5.25 flex-none order-0">
                  {/* Status Dot */}
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-none order-1 border border-white"
                    style={{
                      backgroundColor: isOnline ? "#00BC4E" : "#999999",
                    }}
                  />

                  {/* Status Text */}
                  <div
                    className="w-15 h-5.25 flex-none order-2 flex items-center text-white"
                    style={{
                      fontFamily: "Noto Sans Thai, sans-serif",
                      fontWeight: 400,
                      fontSize: "14px",
                      lineHeight: "21px",
                    }}
                  >
                    {isOnline ? "(Available)" : "ออฟไลน์"}
                  </div>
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

        {/* Chat Content when expanded */}
        {isExpanded && (
          <>
            {/* Chat Center - Content */}
            <div className="flex flex-col items-start p-0 gap-2 w-96 h-10 bg-white flex-none order-1">
              {/* Agent Message Content */}
              <div className="flex flex-row items-center px-4 py-0 gap-1 w-96 h-10 bg-white flex-none order-0">
                {/* Tabs */}
                <div className="flex flex-row items-center p-0 w-43.5 h-10 flex-none order-0 flex-grow">
                  {/* Active Tab */}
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
                      New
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
                      My Work({myWorkItems.length})
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === "new" ? (
              // เดิม: Hint Panel
              <div className="flex flex-col justify-center items-center p-0 w-96 h-[442px] bg-white rounded-lg flex-none order-2 self-stretch flex-grow">
                {/* Hint Content */}
                <div className="flex flex-col items-center p-0 gap-4 w-40 min-w-40 h-24 flex-none order-0">
                  {/* Icon hint */}
                  <div className="flex flex-row items-center p-0.5 gap-2.5 w-14 h-14 flex-none order-0">
                    <Image
                      src="/magnifyingglass.svg"
                      alt="magnifyingglas"
                      width={56}
                      height={56}
                    />
                  </div>

                  {/* Text message */}
                  <div
                    className="w-16.25 h-6 flex-none order-1 flex items-center justify-center"
                    style={{
                      fontFamily: "Noto Sans Thai, sans-serif",
                      fontWeight: 600,
                      fontSize: "16px",
                      lineHeight: "24px",
                      color: "#404954",
                    }}
                  >
                    No chat
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col p-3 w-96 h-[442px] bg-white rounded-lg flex-none order-2 self-stretch flex-grow">   
                <div className="">
                  <MyWork
                    title="New (3)"
                    badgeImageSrc="line.svg" // เก็บไฟล์ภาพไว้ใน /public/images/
                    infos={[
                    { label: "Acc Name", value: "mhog" },
                    { label: "Last Msg", value: "Morning" },
                    { label: "Duration", value: "A12" },
                    ]}
                    // onExpand={() => console.log("expand")}
                    // isExpanded={false}
                />
                </div>
                <div className="mt-3">
                  <MyWork
                    title="New (3)"
                    badgeImageSrc="line.svg" // เก็บไฟล์ภาพไว้ใน /public/images/
                    infos={[
                    { label: "Acc Name", value: "mhog" },
                    { label: "Last Msg", value: "Morning" },
                    { label: "Duration", value: "A12" },
                    ]}
                    // onExpand={() => console.log("expand")}
                    // isExpanded={false}
                />
                </div>
                <div className="mt-3 border-t pt-3">
                  <MyWork
                    title="New (3)"
                    badgeImageSrc="line.svg" // เก็บไฟล์ภาพไว้ใน /public/images/
                    infos={[
                    { label: "Acc Name", value: "mhog" },
                    { label: "Last Msg", value: "Morning" },
                    { label: "Duration", value: "A12" },
                    ]}
                    // onExpand={() => console.log("expand")}
                    // isExpanded={false}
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
