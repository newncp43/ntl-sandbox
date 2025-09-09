"use client";
import React from "react";
import Image from "next/image";

interface MessageItem {
  id: string;
  name: string;
  timestamp: string;
  subtitle: string;
  avatar?: string; // สำหรับรูป avatar หากมี
}

interface NewMessagesProps {
  messages?: MessageItem[];
  onMessageClick?: (messageId: string) => void;
}

const MOCK_MESSAGES: MessageItem[] = [
  {
    id: "1",
    name: "PP K.",
    timestamp: "08/07/2568 11:02",
    subtitle: "Marisa Sannarong | 0y, 0m 5d"
  },
  {
    id: "2", 
    name: "Haris",
    timestamp: "08/07/2568 11:00",
    subtitle: "Marisa Sannarong | 0y, 0m 5d"
  },
  {
    id: "3",
    name: "Sati Sutsawart", 
    timestamp: "08/07/2568, 10:30",
    subtitle: "Marisa Sannarong | 0y, 0m 5d"
  },
  {
    id: "4",
    name: "Manee K.",
    timestamp: "08/07/2568 10:00", 
    subtitle: "Marisa Sannarong | 0y, 0m 5d"
  },
  {
    id: "5",
    name: "Jaidee Mhee",
    timestamp: "08/07/2568 09:45",
    subtitle: "Marisa Sannarong | 0y, 0m 5d"
  },
  {
    id: "6",
    name: "Jaidee Mhee",
    timestamp: "08/07/2568 09:45",
    subtitle: "Marisa Sannarong | 0y, 0m 5d"
  }
];

const NewMessages: React.FC<NewMessagesProps> = ({ 
  messages = MOCK_MESSAGES, 
  onMessageClick 
}) => {
  return (
    <div className="flex flex-col p-0 w-full h-full bg-white overflow-y-auto">
      {messages.map((message, index) => (
        <div key={message.id} className="flex flex-col">
          {/* Message Item */}
          <div 
            className="flex flex-row items-center px-2 py-1.5 gap-2 w-full hover:bg-gray-50 cursor-pointer"
            onClick={() => onMessageClick?.(message.id)}>
            {/* Left Icon */}
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center ">
              <Image
                  src="/phone-chat.svg"
                  alt="phone Icon"
                  width={50}
                  height={50}
                  style={{ objectFit: 'contain' }}
                />
            </div>

            {/* LINE Avatar */}
            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                <Image
                  src="/line.svg"
                  alt="LINE Icon"
                  width={40}
                  height={40}
                  style={{ objectFit: 'contain' }}
                />
            </div>

            {/* Message Content */}
            <div className="flex-1 flex flex-col gap-1 min-w-0">
              {/* Name and Timestamp */}
              <div className="flex flex-row items-center gap-2">
                <span 
                  className="font-semibold text-black text-sm"
                  style={{ 
                    fontSize: "14px",
                    fontWeight: 600
                  }}
                >
                  {message.name}
                </span>
              </div>

               <div className="flex flex-row items-center gap-2">
                <span 
                  className="text-black text-sm"
                  style={{ 
                    fontSize: "12px",
                  }}
                >
                  {message.timestamp}
                </span>
              </div>
            </div>

            {/* Right Arrow/Action Button */}
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                <Image
                  src="/correct.svg"
                  alt="correc Icon"
                  width={27}
                  height={27}
                />
              </div>
            </div>
          </div>
          
          {/* Subtitle - อยู่ใต้รูปในบรรทัดใหม่ */}
          <div className="flex flex-row items-start pl-2 pb-2">
            {/* เว้นพื้นที่ให้ตรงกับตำแหน่ง icon */}

            <span 
              className="text-gray-600 text-sm"
              style={{ 
                fontSize: "12px",
              }}
            >
              {message.subtitle}
            </span>
          </div>
        <hr className="border-[#d5d9dd] mx-2 mr-3" /> 
          {/* Divider line (except for last item) */}
          {/* {index < messages.length - 1 && (
            <div className="w-full h-px bg-gray-200 ml-16"></div>
          )} */}
        </div>
      ))}
    </div>
  );
};

export default NewMessages;