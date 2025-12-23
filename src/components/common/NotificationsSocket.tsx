"use client";

import React, { useEffect, useRef, useState } from "react";
import { App, Button } from "antd";
import { useGetProfileQuery } from "../../lib/api/profileApi";

export interface WSNotification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

const NotificationsSocket = () => {
  const { message } = App.useApp();
  const { data: profile } = useGetProfileQuery();
  const [notifications, setNotifications] = useState<WSNotification[]>([]);
  const wsRef = useRef<WebSocket | null>(null);

  // Wait for profile to load (need profile.data.id)
  useEffect(() => {
    if (!profile?.data?.user_id) return;

    const WS_URL = `wss://engine.careon.io/${profile.data.user_id}/`;
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WS connected");
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      // Expecting single notification
      if (data.type === "notification") {
        setNotifications((prev) => [data.payload, ...prev]);
        message.info(`New notification: ${data.payload.title}`);
      }

      // Expecting bulk data
      if (data.type === "all_notifications") {
        setNotifications(data.payload || []);
      }
    };

    ws.onclose = () => {
      console.log("WS closed");
    };

    return () => {
      ws.close();
    };
  }, [message, profile?.data?.user_id]);

  // Mark single notification as read
  const markSingleRead = (id: string) => {
    if (!wsRef.current) return;

    wsRef.current.send(
      JSON.stringify({
        action: "mark_single_read",
        id,
      })
    );

    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // Mark all notifications as read
  const markAllRead = () => {
    if (!wsRef.current) return;

    wsRef.current.send(
      JSON.stringify({
        action: "mark_all_read",
      })
    );

    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="flex items-center">
      <h3 className="font-semibold mb-2">Live Notifications</h3>

      <Button onClick={markAllRead}>Mark all read</Button>

      {notifications.map((n) => (
        <div
          key={n.id}
          className={`p-3 mb-2 rounded border ${
            n.read ? "bg-gray-100" : "bg-blue-50"
          }`}
        >
          <p className="font-semibold">{n.title}</p>
          <p className="text-sm">{n.message}</p>

          {!n.read && (
            <button
              className="text-blue-600 underline text-sm mt-1"
              onClick={() => markSingleRead(n.id)}
            >
              Mark as read
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default NotificationsSocket;
