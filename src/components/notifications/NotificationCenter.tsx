import { useNotification } from "../../contexts/notifications";

export default function NotificationCenter() {
  const { notifications } = useNotification();

  if (notifications.length === 0) {
    return null;
  }

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case "success":
        return "#d4edda";
      case "error":
        return "#f8d7da";
      case "warning":
        return "#fff3cd";
      case "info":
        return "#d1ecf1";
      default:
        return "#e2e3e5";
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case "success":
        return "#28a745";
      case "error":
        return "#dc3545";
      case "warning":
        return "#ffc107";
      case "info":
        return "#17a2b8";
      default:
        return "#6c757d";
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 1000,
      }}
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          style={{
            marginBottom: "10px",
            padding: "12px",
            backgroundColor: getBackgroundColor(notification.type),
            border: `2px solid ${getBorderColor(notification.type)}`,
            borderRadius: "4px",
            minWidth: "300px",
            animation: "slideIn 0.3s ease-in-out",
          }}
        >
          <strong>{notification.type.toUpperCase()}:</strong>{" "}
          {notification.message}
        </div>
      ))}
    </div>
  );
}
