"use client";
 
import React from "react";
import th from "antd/es/date-picker/locale/th_TH";
import dayTh from "dayjs/locale/th";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import { DatePicker } from "antd";
 
dayjs.extend(buddhistEra);
dayjs.locale(dayTh);
 
const buddhistLocale: typeof th = {
  ...th,
  lang: {
    ...th.lang,
    fieldDateFormat: "BBBB-MM-DD",
    fieldDateTimeFormat: "BBBB-MM-DD HH:mm:ss",
    yearFormat: "BBBB",
    cellYearFormat: "BBBB",
  },
};
 
export default function HomePage() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onChange = (date: any, dateString: string | string[]) => {
        if (Array.isArray(dateString)) {
            console.log("Date strings:", dateString);
        } else {
            console.log("Date string:", dateString);
        }
    };
    
    return (
        <div style={{ padding: '20px' }}>
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>เลือกวันที่:</label>
                <DatePicker locale={buddhistLocale} onChange={onChange} />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>เลือกวันที่และเวลา:</label>
                <DatePicker 
                    showTime 
                    locale={buddhistLocale} 
                    onChange={onChange}
                    format="BBBB-MM-DD HH:mm:ss"
                />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>เลือกวันที่และเวลา (แบบกำหนดเอง):</label>
                <DatePicker 
                    showTime={{
                        format: 'HH:mm:ss',
                        defaultValue: dayjs('00:00:00', 'HH:mm:ss'),
                    }}
                    locale={buddhistLocale} 
                    onChange={onChange}
                    format="BBBB-MM-DD HH:mm:ss"
                />
            </div>
            
            <div>
                <label style={{ display: 'block', marginBottom: '8px' }}>เลือกเฉพาะเวลา:</label>
                <DatePicker.TimePicker 
                    onChange={onChange}
                    format="HH:mm:ss"
                />
            </div>
        </div>
    );
}