import { useEffect, useState } from 'react';
import { Notification } from '../types/notification';

const WS_URL = process.env.API_WEBSOCKET_URL || 'localhost:8080';


export function useWebSocket(userID: string) {
  const [newNotification, setNewNotification] = useState<Notification | null>(null);

  useEffect(() => {
    // ws://localhost:8080/api/v1/ws/CF33159
    const ws = new WebSocket(`ws://${WS_URL}/api/v1/ws/${userID}`);


    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log('WebSocket data ', data);
        if (data.type === 'notification') setNewNotification(data.data as Notification);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };

    ws.onclose = () => {
      console.log('WebSocket connection closed.');
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return () => {
      ws.close();
    };
  }, []);

  return newNotification;
}