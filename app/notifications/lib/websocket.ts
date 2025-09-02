import { useEffect, useState } from 'react';
import { Notification } from '../types/notification';

const WS_URL = 'ws://localhost:8080/ws';

export function useWebSocket() {
  const [newNotification, setNewNotification] = useState<Notification | null>(null);

  useEffect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setNewNotification(data as Notification);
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