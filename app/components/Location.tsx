'use client';
import React, { useState } from 'react';
import Image from "next/image";
import th from "antd/es/date-picker/locale/th_TH";
import dayTh from "dayjs/locale/th";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import { DatePicker } from "antd";

dayjs.extend(buddhistEra);
dayjs.locale(dayTh);
interface options {
  id: number;
  name: string;
  star: number;
  address: string;
  selected: boolean;
}

const Location = () => { 
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [locationName, setLocationName] = useState<string>();
  const [locationDatas, setLocationData] = useState<options[]>([]);
  const [selectedTerm, setSelectedTerm] = useState<number>(1);
  const [imagesStar, setImagesStar] = useState<{ id: number, starLocation: string[], openTime: object[]}[]>([]);
  const [openTimes, setOpenTims] = useState([{day: '-', time: '-'}, {day: '-', time: '-'}, {day: '-', time: '-'}]);
  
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

  const newImages = [...imagesStar];
  function showStar  (idLocation: number, number: number) {
    const opneTime = [{day: 'จันทร์ - ศุกร์', time: '08:30 - 17:30'}];
    const starLocation : string[] =  [];
    for (let i = 0; i < number; i++) {
      starLocation.push('/Star01.svg');
    }
    if (number < 5) {
      let num = 5 - number;
      for (let i = 0; i < num; i++) {
        starLocation.push('/Star02.svg');
      }
    }

    console.log(newImages);
    newImages.push({ id: idLocation, starLocation: starLocation, openTime : opneTime});
    setImagesStar(newImages)
    // imagesStar.push(uiStar)
    // setImagesStar(uiStar);
  }

  const searchLocation = () => {
    setLocationData([
      { id: 1, name: 'สาขาวารินชำราบ', star: 5, address: 'วารินชำราบ, 45 ถนนวารินฯพิบูลฯ, อำเภอวารินทร์ชำราบ, จังหวัดอุบลราชธานี 34190', selected:false },
      { id: 2, name: 'สาขาเจริญศรีอุบล', star: 3, address: '88, แสนสุข, 2, ตำบลแสนสุข, อำเภอวารินทร์ชำราบ, จังหวัดอุบลราชธานี 34190', selected:false },
      { id: 3, name: 'สาขาสถลมาร์ค', star: 1, address: 'วารินชำราบ, 452/3 ถนนสถลหมาก, ตำบลวารินทร์ชำราบ, อำเภอวารินทร์ชำราบ, จังหวัดอุบลราชธานี 34190', selected:false },
    ]);
    for (let i = 0; i < locationDatas.length; i++) {
      showStar(locationDatas[i].id, locationDatas[i].star)
    }
    
  }

  const onChange = (date: any, dateString: string) => {
      console.log(date, dateString);
  };
  

  return (
    <div className="max-w-[2000px] mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-t-lg">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-600 hover:text-gray-800 transition-colors"
            >
              <svg
                className={`w-4 h-4 transform transition-transform ${
                  isExpanded ? 'rotate-0' : '-rotate-90'
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <h2 className="text-lg font-bold text-gray-700">สาขาใกล้คุณ</h2>
          </div>
        </div>
        {isExpanded && (
          <div className="p-6 space-y-6">
            {/* Question 21 - Name Confirmation */}
            <div className="grid grid-cols-1">
              <div className="col-1">
                <p className="text-gray-700 text-sm">
                  20. ลูกค้าสะดวกยื่นเอกสารที่สาขาแถวไหนคะ
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4">
              <div className="col-span-3 pr-5">
                  <input
                    type="text"
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    placeholder='ค้นหาสาขาใกล้เคียง'
                    className="w-full px-3 py-2 mr-1 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                {/* <label className="select-floating-label" htmlFor="selectFloating">ค้นหาสาขาใกล้เคียง</label> */}
              </div>
              <div className="col-4">
                <button onClick={() => searchLocation} className='w-full px-4 py-2 text-sm font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-white bg-blue-500'>
                  ค้นหา
                </button>
              </div>
              <div className="col-span-3 text-gray-500 text-xs"> *ค้นหาสาขาโดยระบุตำแหน่งสถานที่ใกล้เคียง เช่น ชื่อเขต ชื่อถนน ชื่อตำบล ชื่อสถานที่ </div>
            </div>

            <div className="grid grid-cols-1 border-b-2 border-indigo-500">
              <div className="col-1">
                <p className="font-bold">
                  ผลการค้นหา
                </p>
              </div>
            </div>
            <div>
              {locationDatas.map(( location , index) => (
                <div className="grid grid-cols-1 border border-indigo-500 rounded-lg px-4 py-3 mb-3 bg-gray-50" key={location.id}>
                  <div className="col-1 flex items-center gap-2">

                    <button
                      onClick={() => setSelectedTerm(location.id)}
                      className={`w-4 h-4 rounded-full border-2 transition-colors ${
                        location.id === selectedTerm
                          ? 'bg-blue-600 border-blue-600'
                          : 'bg-white border-gray-300 hover:border-blue-400'
                      }`}
                    >
                      {location.id === selectedTerm && (
                        <div className="w-2 h-2 bg-white rounded-full mx-auto"></div>
                      )}
                    </button>
                    {/* locationName */}
                    <span className="font-bold text-sm">{location.name}</span>

                    {/* star */}
                    <div className='flex'>
                      {imagesStar[index] !== undefined && (imagesStar[index].starLocation.map((star, index) =>
                        <div key={index}>
                          <Image src={star} width={20} height={20} alt="copy" />
                        </div>
                      ))}
                    </div>


                    <span className="text-gray-500 text-sm">{location.address}</span>
                  </div>
                </div>
              ))}
            </div>
            


            <div className='mb-1'>
                <p className="text-gray-700 text-sm">
                  21. สรุปเป็นสาขา
                  <span className="inline-block text-center text-sm items-center ml-2 mr-2 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap font-bold w-30" >{ locationName }</span>
                </p>
            </div>
            {openTimes.map((time, index) => (
              <div className='mb-1 px-5' key={index}>
                <p className="text-gray-700 text-sm">
                  วัน  
                <span className="inline-block items-center text-sm text-center w-30 ml-2 mr-2 text-blue-600 bg-blue-100 rounded-full font-bold w-30" >{ time.day }</span>
                  ตั้งแต่เวลา
                <span className="inline-block items-center text-sm text-center w-30 ml-2 mr-2 text-blue-600 bg-blue-100 rounded-full font-bold w-30" >{ time.time }</span>
              </p>
              </div>
            ))}
            

            <div className="grid grid-cols-2 mt-5">
              <div className="col-1">
                <p className="text-gray-700 text-sm">
                  22. ขอทราบวันและเวลาที่ลูกค้าสะดวกเข้าสาขาค่ะ/ครับ
                </p>
              </div>
              <div className="col-2 items-center text-right">
                <DatePicker 
                  showTime 
                  locale={buddhistLocale} 
                  onChange={(val) => onChange(buddhistLocale, '')}
                  format="BBBB-MM-DD HH:mm:ss"
                />
              </div>
            </div>

            <div className="grid grid-cols-1">
              <div className="col-1">
                <p className="text-gray-700 text-sm">
                  23. นอกจากรถคันนี้ ลูกค้ามีรถคันอื่นๆที่ถือครองกรรมสิทธิ์อีกมั้ย คะ /ครับ
                </p>
                <p className="text-gray-700 text-sm">
                  // หรือโฉนดที่ดินที่ถือกรรมสิทธิ์ก็สามารถนำมาขอสินเชื่อเพิ่มเติมได้อีก คะ/ครับ
                </p>
              </div>
            </div>
          </div>

          
        )}
      </div>
    </div>
  );
}
export default Location;