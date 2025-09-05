"use client";
import React, { useState } from "react";
import Image from "next/image";

type InfoItem = {
  label: string;
  value: string;
};

interface MyWorkProps {
  title?: string;
  infos?: InfoItem[];
  badgeImageSrc?: string;
  onMinimize?: () => void;
  onClose?: () => void;
  onExpand?: () => void;
  isExpanded?: boolean;
  defaultExpanded?: boolean;
  showBorder?: boolean;
}

export default function MyWork({
  title = "Agent Workspace / Form / Header",
  infos = [
    { label: "Label 1", value: "Value 1" },
    { label: "Label 2", value: "Value 2" },
    { label: "Label 3", value: "Value 3" },
  ],
  badgeImageSrc,
  onMinimize,
  onClose,
  onExpand,
  isExpanded,
  defaultExpanded = true,
  showBorder = false,
}: MyWorkProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  
  const expanded = isExpanded !== undefined ? isExpanded : internalExpanded;
  
  const handleToggle = () => {
    if (isExpanded !== undefined) {
      onExpand?.();
    } else {
      setInternalExpanded(!internalExpanded);
    }
  };

  const cols = infos.slice(0, 3);

  const truncateText = (text: string, maxLength: number = 12) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <div className="flex flex-col">
      {showBorder && (
        <div 
          style={{ 
            width: 352, 
            height: 1, 
            background: "#EAECEE", 
            marginBottom: 12 
          }} 
        />
      )}
      
      <div
        className="flex flex-col items-start transition-all duration-300"
        style={{ 
          width: 352, 
          height: expanded ? 126 : 48, 
          border: "1px solid #D5D9DD", 
          borderRadius: 8, 
          overflow: "hidden" 
        }}
      >
        <div
          className="flex items-center cursor-pointer"
          style={{
            width: 352,
            height: 48,
            padding: 16,
            gap: 12,
            background: "#F6F9FE",
          }}
          onClick={handleToggle}
        >
          <div
            className="flex-1 font-bold"
            style={{ 
              fontFamily: "Noto Sans Thai, system-ui, sans-serif", 
              fontSize: 16, 
              lineHeight: "24px", 
              color: "#404954" 
            }}
          >
            {title}
          </div>
          <Image
            src="downvecter.svg"
            alt={expanded ? "Collapse" : "Expand"}
            width={16}
            height={16}
            className={`cursor-pointer transition-transform duration-300 ${expanded ? 'rotate-180' : 'rotate-0'}`}
          />
        </div>

        {expanded && (
          <div
            style={{ padding: 8, gap: 8, width: 352, height: 78 }}
            className="flex flex-col"
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: 336,
                height: 62,
                padding: 8,
                background: "#FFFFFF",
                boxShadow: "0px 2px 4px rgba(34,34,34,0.2)",
                borderRadius: 8,
              }}
            >
              <div className="flex items-center" style={{ gap: 12 }}>
                <div className="relative" style={{ width: 24, height: 24 }}>
                  {badgeImageSrc ? (
                    <Image
                      src={badgeImageSrc}
                      alt="badge"
                      fill
                      style={{ objectFit: "cover", borderRadius: 4 }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        background: "#E6EEF9",
                        borderRadius: 4,
                      }}
                    />
                  )}
                </div>

                <div
                  className="flex items-center"
                  style={{ width: 280, height: 46, gap: 8 }}
                >
                  {cols.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center"
                      style={{ width: 84.67, height: 46 }}
                    >
                      <div
                        className="flex flex-col items-center"
                        style={{ width: "100%", gap: 4 }}
                      >
                        <div
                          style={{
                            width: 57,
                            height: 18,
                            fontFamily: "Noto Sans Thai, system-ui, sans-serif",
                            fontSize: 12,
                            lineHeight: "18px",
                            color: "#5E687D",
                          }}
                        >
                          {it.label}
                        </div>
                        <div
                          style={{
                            width: "100%",
                            height: 21,
                            fontFamily: "Noto Sans Thai, system-ui, sans-serif",
                            fontSize: 14,
                            fontWeight: 700,
                            lineHeight: "21px",
                            textAlign: "center",
                            color: "#404954",
                          }}
                          title={it.value}
                        >
                          {truncateText(it.value)}
                        </div>
                      </div>

                      {idx < cols.length - 1 && (
                        <div
                          style={{
                            width: 1,
                            height: 46,
                            marginLeft: 8,
                            background: "#EAECEE",
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
       <hr className="border-[#d5d9dd] mt-3 m-0.5 mr-2.5" />
    </div>
  );
}