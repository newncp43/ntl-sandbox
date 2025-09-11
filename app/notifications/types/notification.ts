export interface Notification {
  id: number;
  sType: string;
  sMessage: string;
  bIsRead: boolean;
  bIsImportant: boolean;
  dCreatedate: string; // ใช้ string สำหรับ Date/Time ที่มาจาก API
}