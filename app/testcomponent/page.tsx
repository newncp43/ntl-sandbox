"use client";

import React from "react";
import { DatePicker, Space, TimePicker, Button } from "antd";
import th from "antd/es/date-picker/locale/th_TH";
import dayTh from "dayjs/locale/th";
import dayjs, { Dayjs } from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import type { TimeRangePickerProps } from 'antd';
import Footer from "../components/Footer";
import router from "next/router";

dayjs.extend(buddhistEra);
dayjs.locale(dayTh);

const { RangePicker } = DatePicker;

const buddhistLocale: typeof th = {
  ...th,
  lang: {
    ...th.lang,
    fieldDateFormat: "BBBB-MM-DD",
    fieldDateTimeFormat: "BBBB-MM-DD HH:mm:ss",
    yearFormat: "BBBB",
    cellYearFormat: "BBBB",
    ok: "ยืนยัน",
    cancel: "ยกเลิก",
  },
};

// Presets for single DatePicker (Thai labels)
const singlePresets = [
  { label: "เมื่อวาน", value: dayjs().add(-1, "d") },
  { label: "สัปดาห์ที่แล้ว", value: dayjs().add(-7, "d") },
  { label: "เดือนที่แล้ว", value: dayjs().add(-1, "month") },
];

// Presets for range pickers (Thai labels)
const rangePresets: TimeRangePickerProps["presets"] = [
  { label: "7 วันที่ผ่านมา", value: [dayjs().add(-7, "d"), dayjs()] },
  { label: "14 วันที่ผ่านมา", value: [dayjs().add(-14, "d"), dayjs()] },
  { label: "30 วันที่ผ่านมา", value: [dayjs().add(-30, "d"), dayjs()] },
  { label: "90 วันที่ผ่านมา", value: [dayjs().add(-90, "d"), dayjs()] },
];

export default function HomePage(): TSX.Element {
  const handleDateChange = (date: Dayjs | null, dateString: string) => {
    if (date) {
      console.log("Single date (Dayjs):", date);
    }
    console.log("Single date string:", dateString);
  };

  const handleDateTimeChange = (date: Dayjs | null, dateString: string) => {
    console.log("Single datetime string:", dateString);
  };

  const handleRangeChange = (
    dates: null | (Dayjs | null)[],
    dateStrings: string[]
  ) => {
    if (dates) {
      console.log("Range from:", dates[0], "to:", dates[1]);
      console.log("Range strings:", dateStrings);
    } else {
      console.log("Range cleared");
    }
  };

  const handleTimeChange = (time: Dayjs | null, timeString: string) => {
    console.log("Time:", time, "string:", timeString);
  };

  return (
    <>
      <style jsx global>{`
        /* ย้าย presets ไปด้านขวา */
        .ant-picker-dropdown .ant-picker-panels {
          flex-direction: row-reverse !important;
        }
        
        /* ปรับ margin ของ presets */
        .ant-picker-presets {
          margin-left: 12px !important;
          margin-right: 0 !important;
          border-left: 1px solid #d9d9d9 !important;
          border-right: none !important;
          padding-left: 12px !important;
          padding-right: 0 !important;
        }
        
        /* ปรับขนาดของ preset list */
        .ant-picker-presets ul {
          min-width: 120px;
        }
      `}</style>
    <div style={{ padding: "20px" }}>
      <Space direction="vertical" size={20} style={{ width: "100%" }}>
        {/* Simple DatePicker with presets */}
        <div>
          <label style={{ display: "block", marginBottom: "8px" }}>
            เลือกวันที่ (พร้อม Presets):
          </label>
          <DatePicker
            locale={buddhistLocale}
            onChange={handleDateChange}
            presets={singlePresets}
            format="BBBB-MM-DD"
            style={{ width: 260 }}
            placement="bottomRight"
            renderExtraFooter={() => (
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <Button size="small" style={{ marginRight: 8 }}>
                  ยกเลิก
                </Button>
                <Button type="primary" size="small">
                  ยืนยัน
                </Button>
              </div>
            )}
          />
        </div>

        {/* DatePicker with time (single) */}
        <div>
          <label style={{ display: "block", marginBottom: "8px" }}>
            เลือกวันที่และเวลา (พร้อม Presets):
          </label>
          <DatePicker
            showTime
            locale={buddhistLocale}
            onChange={handleDateTimeChange}
            format="BBBB-MM-DD HH:mm:ss"
            presets={singlePresets}
            style={{ width: 320 }}
            placement="bottomRight"
            renderExtraFooter={() => (
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <Button size="small" style={{ marginRight: 8 }}>
                  ยกเลิก
                </Button>
                <Button type="primary" size="small">
                  ยืนยัน
                </Button>
              </div>
            )}
          />
        </div>

        {/* RangePicker (date ranges) with presets */}
        <div>
          <label style={{ display: "block", marginBottom: "8px" }}>
            เลือกช่วงวันที่ (RangePicker) พร้อม Presets:
          </label>
          <RangePicker
            presets={rangePresets}
            locale={buddhistLocale}
            onChange={handleRangeChange}
            format="BBBB-MM-DD"
            style={{ width: 520 }}
            placement="bottomRight"
            renderExtraFooter={() => (
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <Button size="small" style={{ marginRight: 8 }}>
                  ยกเลิก
                </Button>
                <Button type="primary" size="small">
                  ยืนยัน
                </Button>
              </div>
            )}
          />
        </div>

        {/* RangePicker with time + presets (including function-based preset) */}
        <div>
          <label style={{ display: "block", marginBottom: "8px" }}>
            เลือกช่วงวันที่และเวลา (ตอนนี้ ~ สิ้นวัน + Presets):
          </label>
          <RangePicker
            presets={[
              {
                label: (
                  <span aria-label="Current Time to End of Day">ตอนนี้ ~ สิ้นวัน</span>
                ),
                // function presets supported in antd 5.8.0+
                value: () => [dayjs(), dayjs().endOf("day")],
              },
              ...rangePresets,
            ]}
            showTime
            locale={buddhistLocale}
            onChange={handleRangeChange}
            format="BBBB-MM-DD HH:mm:ss"
            style={{ width: 640 }}
            placement="bottomRight"
            renderExtraFooter={() => (
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <Button size="small" style={{ marginRight: 8 }}>
                  ยกเลิก
                </Button>
                <Button type="primary" size="small">
                  ยืนยัน
                </Button>
              </div>
            )}
          />
        </div>

        {/* TimePicker (only time) */}
        <div>
          <label style={{ display: "block", marginBottom: "8px" }}>
            เลือกเฉพาะเวลา:
          </label>
          <TimePicker
            onChange={handleTimeChange}
            format="HH:mm:ss"
            defaultValue={dayjs("00:00:00", "HH:mm:ss")}
            renderExtraFooter={() => (
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <Button size="small" style={{ marginRight: 8 }}>
                  ยกเลิก
                </Button>
                <Button type="primary" size="small">
                  ยืนยัน
                </Button>
              </div>
            )}
          />
        </div>
      </Space>
      <div className="fixed bottom-0 left-0 w-full p-20">
        <Footer 
        onHomeClick={() => router.push('/')}
        onSearchClick={() => router.push('/search')}
        onFavoriteClick={() => router.push('/favorites')}
        onProfileClick={() => router.push('/profile')}
        onSettingsClick={() => router.push('/settings')}
      />
      </div>
    </div>
    </>
  );
}