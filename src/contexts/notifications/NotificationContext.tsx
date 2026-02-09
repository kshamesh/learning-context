import { createContext, useState, useCallback } from "react";
import type { ReactNode } from "react";

// Step 1: Define notification types
export interface Notification {
  id: string;
  message: string;
  type: "success" | "error" | "warning" | "info";
}

export interface NotificationContextType {
  notifications: Notification[];
  addNotification: (
    message: string,
    type: "success" | "error" | "warning" | "info",
  ) => void;
  removeNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

// Step 2: Create the notification context
export const NotificationContext = createContext<
  NotificationContextType | undefined
>(undefined);

// Step 3: Create the provider component
export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback(
    (message: string, type: "success" | "error" | "warning" | "info") => {
      const id = Math.random().toString(36).substr(2, 9);
      const notification: Notification = { id, message, type };

      setNotifications((prev) => [...prev, notification]);

      // Auto-remove notification after 3 seconds
      setTimeout(() => {
        removeNotification(id);
      }, 3000);
    },
    [],
  );

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}
