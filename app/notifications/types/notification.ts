export interface Notification {
  id: number;
  sType: string;
  sMessage: string;
  bRead: boolean;
  bIsImportant: boolean;
  dCreatedAt: string; // ใช้ string สำหรับ Date/Time ที่มาจาก API
}