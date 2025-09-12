import { Notification } from '../types/notification';
import { mockNotifications } from '../mock/notification';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080/api/v1';
const API_KEY = process.env.API_KEY || 'NTL-Telesales-API-Key';

interface ApiResponse {
  status: string;
  data?: Notification[];
  message?: string;
  unread_count?: number;
}

interface ApiResponseError {
  status: 'error';
  message: string;
}


export async function getNotifications(userID: string, page: number): Promise<ApiResponse | ApiResponseError> {
  try {
    const environment = process.env.NODE_ENV;
    
    if (process.env.NODE_ENV === 'production') {
      console.log('Fetching mock data in production environment.');
      // ส่งข้อมูล mock กลับไปทันที
      return {
        status: 'success',
        data: mockNotifications as Notification[],
        unread_count: mockNotifications.filter(n => !n.bIsRead).length,
      } as ApiResponse;
    }
    console.log('Environment:', environment);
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
      message: (error as Error).message,
    };
  }
}

export async function markAllAsRead(userID: string): Promise<ApiResponse | ApiResponseError> {
  try {
    if (process.env.NODE_ENV === 'production') {
      console.log('Fetching mock data in production environment.');
      return {
        status: 'success',
        message: 'All notifications marked as read (mock)',
      } as ApiResponse;
    }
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
    // You may want to parse and return the response, or return a success message
    const data = await response.json();
    return {
      status: data.status,
      message: data.message,
    } as ApiResponse;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return {
      status: 'error',
      message: (error as Error).message,
    } as ApiResponseError;
  }
}

export async function markAsRead(notificationID: number): Promise<ApiResponse | ApiResponseError> {
  try {
    if (process.env.NODE_ENV === 'production') {
      console.log('Fetching mock data in production environment.');
      return {
        status: 'success',
        message: 'Notification marked as read',
      } as ApiResponse;
    }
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
        const data = await response.json();
    return {
      status: data.status,
      message: data.message,
    } as ApiResponse;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return {
      status: 'error',
      message: (error as Error).message,
    } as ApiResponseError;
  }
}