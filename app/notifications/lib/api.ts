import { Notification } from '../types/notification';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080/api/v1';
const API_KEY = process.env.API_KEY || 'NTL-Telesales-API-Key';

interface ApiResponse {
  status: string;
  data: Notification[];
  message?: string;
  unread_count: number;
}


export async function getNotifications(userID: string, page: number): Promise<ApiResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/notifications/${userID}?page=${page}`, {
      headers: {
        'X-API-Key': API_KEY,
      },
      cache: 'no-store' // ไม่ให้ Next.js แคชข้อมูลนี้
    });
    // console.log('response: getNotifications ', response);
    if (!response.ok) {
      throw new Error('Failed to fetch notifications');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return {
      status: 'error',
      data: [],
      message: (error as Error).message,
      unread_count: 0
    };
  }
}

export async function markAllAsRead(userID: string): Promise<void> {
  try {
    // http://localhost:8080/api/v1/notifications/CF33159/read/all
    const response = await fetch(`${API_BASE_URL}/notifications/${userID}/read/all`, {
      method: 'PUT',
      headers: {
          'Content-Type': 'application/json',
          'X-API-Key': API_KEY,
      },
    });
    console.log('response: markAllAsRead ', response);
    if (!response.ok) {
      throw new Error('Failed to fetch notifications');
    }
  } catch (error) {
    console.error('Error fetching notifications:', error);
  }
}

export async function markAsRead(notificationID: number): Promise<void> {
  try {
    // http://localhost:8080/api/v1/notifications/read-by-id/5
    const response = await fetch(`${API_BASE_URL}/notifications/read-by-id/${notificationID}`, {
      method: 'PUT',
      headers: {
          'Content-Type': 'application/json',
          'X-API-Key': API_KEY,
      },
    });
    console.log('response: markAsRead ', response);
    if (!response.ok) {
      throw new Error('Failed to fetch notifications');
    }
  } catch (error) {
    console.error('Error fetching notifications:', error);
  }
}