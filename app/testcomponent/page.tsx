// "use client";

// import React from "react";
// import { DatePicker, Space, TimePicker } from "antd";
// import th from "antd/es/date-picker/locale/th_TH";
// import dayTh from "dayjs/locale/th";
// import dayjs, { Dayjs } from "dayjs";
// import buddhistEra from "dayjs/plugin/buddhistEra";
// import type { TimeRangePickerProps } from 'antd';

// dayjs.extend(buddhistEra);
// dayjs.locale(dayTh);

// const { RangePicker } = DatePicker;

// const buddhistLocale: typeof th = {
//   ...th,
//   lang: {
//     ...th.lang,
//     fieldDateFormat: "BBBB-MM-DD",
//     fieldDateTimeFormat: "BBBB-MM-DD HH:mm:ss",
//     yearFormat: "BBBB",
//     cellYearFormat: "BBBB",
//   },
// };

// // Presets for single DatePicker
// const singlePresets = [
//   { label: "Yesterday", value: dayjs().add(-1, "d") },
//   { label: "Last Week", value: dayjs().add(-7, "d") },
//   { label: "Last Month", value: dayjs().add(-1, "month") },
// ];

// // Presets for range pickers
// const rangePresets: TimeRangePickerProps["presets"] = [
//   { label: "Last 7 Days", value: [dayjs().add(-7, "d"), dayjs()] },
//   { label: "Last 14 Days", value: [dayjs().add(-14, "d"), dayjs()] },
//   { label: "Last 30 Days", value: [dayjs().add(-30, "d"), dayjs()] },
//   { label: "Last 90 Days", value: [dayjs().add(-90, "d"), dayjs()] },
// ];

// export default function HomePage(): TSX.Element {
//   const handleDateChange = (date: Dayjs | null, dateString: string) => {
//     if (date) {
//       console.log("Single date (Dayjs):", date);
//     }
//     console.log("Single date string:", dateString);
//   };

//   const handleDateTimeChange = (date: Dayjs | null, dateString: string) => {
//     console.log("Single datetime string:", dateString);
//   };

//   const handleRangeChange = (
//     dates: null | (Dayjs | null)[],
//     dateStrings: string[]
//   ) => {
//     if (dates) {
//       console.log("Range from:", dates[0], "to:", dates[1]);
//       console.log("Range strings:", dateStrings);
//     } else {
//       console.log("Range cleared");
//     }
//   };

//   const handleTimeChange = (time: Dayjs | null, timeString: string) => {
//     console.log("Time:", time, "string:", timeString);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <Space direction="vertical" size={20} style={{ width: "100%" }}>
//         {/* Simple DatePicker with presets */}
//         <div>
//           <label style={{ display: "block", marginBottom: "8px" }}>
//             เลือกวันที่ (พร้อม Presets):
//           </label>
//           <DatePicker
//             locale={buddhistLocale}
//             onChange={handleDateChange}
//             presets={singlePresets}
//             format="BBBB-MM-DD"
//             style={{ width: 260 }}
//           />
//         </div>

//         {/* DatePicker with time (single) */}
//         <div>
//           <label style={{ display: "block", marginBottom: "8px" }}>
//             เลือกวันที่และเวลา (พร้อม Presets):
//           </label>
//           <DatePicker
//             showTime
//             locale={buddhistLocale}
//             onChange={handleDateTimeChange}
//             format="BBBB-MM-DD HH:mm:ss"
//             presets={singlePresets}
//             style={{ width: 320 }}
//           />
//         </div>

//         {/* RangePicker (date ranges) with presets */}
//         <div>
//           <label style={{ display: "block", marginBottom: "8px" }}>
//             เลือกช่วงวันที่ (RangePicker) พร้อม Presets:
//           </label>
//           <RangePicker
//             presets={rangePresets}
//             locale={buddhistLocale}
//             onChange={handleRangeChange}
//             format="BBBB-MM-DD"
//             style={{ width: 520 }}
//           />
//         </div>

//         {/* RangePicker with time + presets (including function-based preset) */}
//         <div>
//           <label style={{ display: "block", marginBottom: "8px" }}>
//             เลือกช่วงวันที่และเวลา (Now ~ EOD + Presets):
//           </label>
//           <RangePicker
//             presets={[
//               {
//                 label: (
//                   <span aria-label="Current Time to End of Day">Now ~ EOD</span>
//                 ),
//                 // function presets supported in antd 5.8.0+
//                 value: () => [dayjs(), dayjs().endOf("day")],
//               },
//               ...rangePresets,
//             ]}
//             showTime
//             locale={buddhistLocale}
//             onChange={handleRangeChange}
//             format="BBBB-MM-DD HH:mm:ss"
//             style={{ width: 640 }}
//           />
//         </div>

//         {/* TimePicker (only time) */}
//         <div>
//           <label style={{ display: "block", marginBottom: "8px" }}>
//             เลือกเฉพาะเวลา:
//           </label>
//           <TimePicker
//             onChange={handleTimeChange}
//             format="HH:mm:ss"
//             defaultValue={dayjs("00:00:00", "HH:mm:ss")}
//           />
//         </div>
//       </Space>
//     </div>
//   );
// }
