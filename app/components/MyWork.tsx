"use client";
import React from "react";
import Image from "next/image";

type InfoItem = {
  label: string;
  value: string;
};
interface MyWorkProps {
  title?: string;
  infos?: InfoItem[]; // expected 3 items
  badgeImageSrc?: string;
  onMinimize?: () => void;
  onClose?: () => void;
  onExpand?: () => void;
  isExpanded?: boolean;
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
  isExpanded = false,
}: MyWorkProps) {
  // clamp to 3 columns (design has 3 infos)
  const cols = infos.slice(0, 3);

  return (
    <div
      className="flex flex-col items-start"
      style={{ width: 352, height: 126, border: "1px solid #D5D9DD", borderRadius: 8, overflow: "hidden" }}
    >
      {/* Header */}
      <div
        className="flex items-center"
        style={{
          width: 352,
          height: 48,
          padding: 16,
          gap: 12,
          background: "#F6F9FE",
          // borderTopLeftRadius: 8,   // <--- ลบออก
          // borderTopRightRadius: 8,  // <--- ลบออก
        }}
      >
        <div
          className="flex-1 font-bold"
          style={{ fontFamily: "Noto Sans Thai, system-ui, sans-serif", fontSize: 16, lineHeight: "24px", color: "#404954" }}
        >
          {title}
        </div>
        <Image
          src="downvecter.svg"
          alt="Minimize"
          width={16}
          height={16}
          className="cursor-pointer"
          onClick={onMinimize}
        />
      </div>

      {/* Body */}
      <div
        style={{ padding: 8, gap: 8, width: 352, height: 78 }}
        className="flex flex-col"
      >
        <div
          className="flex items-start"
          style={{
            width: 336,
            height: 62,
            padding: 8,
            gap: 22,
            background: "#FFFFFF",
            boxShadow: "0px 2px 4px rgba(34,34,34,0.2)",
            borderRadius: 8,
          }}
        >
          {/* optional left icon / image (matches "ic-line" / image 25) */}
          <div className="relative" style={{ width: 24, height: 24 }}>
            {badgeImageSrc ? (
              <Image
                src={badgeImageSrc}
                alt="badge"
                fill
                style={{ objectFit: "contain" }}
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

          {/* Right content: 3 info columns */}
          <div
            className="flex items-center"
            style={{ width: 320, height: 46, gap: 8 }}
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
                  >
                    {it.value}
                  </div>
                </div>

                {/* divider except after last */}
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
  );
}
