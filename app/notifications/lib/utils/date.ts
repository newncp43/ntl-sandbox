// src/lib/utils/date.ts

export function timeAgo(timestamp: string): string {
  const now = new Date(); // สร้างวัตถุ Date จากเวลาปัจจุบันของเครื่องผู้ใช้
  const past = new Date(timestamp); // สร้างวัตถุ Date จากเวลาที่ได้จาก API (เวลา UTC)
  console.log('past:', timestamp);
  console.log('past:', past);
  // ผลลัพธ์จากการลบกันจะได้ผลต่างของเวลาที่แม่นยำ ไม่ว่า Timezone จะต่างกันหรือไม่ก็ตาม
  const seconds = Math.floor((now.getTime() - past.getTime()) / 1000);
  console.log('seconds:', seconds);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
    
  if (seconds < 60) {
    return "เมื่อสักครู่";
  }
  if (minutes < 60) {
    return `${minutes} นาทีที่แล้ว`;
  }
  if (hours < 24) {
    return `${hours} ชั่วโมงที่แล้ว`;
  }
  return `${days} วันที่แล้ว`;

}