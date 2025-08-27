// "use client";
 
// import React from "react";
// import th from "antd/es/date-picker/locale/th_TH";
// import dayTh from "dayjs/locale/th";
// import dayjs from "dayjs";
// import buddhistEra from "dayjs/plugin/buddhistEra";
// import { DatePicker } from "antd";
 
// dayjs.extend(buddhistEra);
// dayjs.locale(dayTh);
 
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
 
// export default function HomePage() {
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     const onChange = (date: any, dateString: string) => {
//         console.log(date, dateString);
//     };
//   return <DatePicker locale={buddhistLocale} onChange={onChange} />;
// }