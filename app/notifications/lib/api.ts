import { Notification } from '../types/notification';

const API_BASE_URL = 'http://localhost:8080/api';

export async function getNotifications(userId: string, page: number): Promise<Notification[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/notifications?sUserID=${userId}&page=${page}`, {
      cache: 'no-store' // ไม่ให้ Next.js แคชข้อมูลนี้
    });
    if (!response.ok) {
      throw new Error('Failed to fetch notifications');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return [];
  }
}