import type { Notification as NotificationType } from "../hooks/useNotifications";

interface Props {
  notification: NotificationType;
  onRemove: (id: string) => void;
}

export default function Notification({ notification, onRemove }: Props) {
  const getNotificationStyles = () => {
    switch (notification.type) {
      case "success":
        return "bg-green-100 border-green-400 text-green-700";
      case "error":
        return "bg-red-100 border-red-400 text-red-700";
      case "info":
        return "bg-blue-100 border-blue-400 text-blue-700";
      default:
        return "bg-gray-100 border-gray-400 text-gray-700";
    }
  };

  return (
    <div
      className={`fixed top-4 right-4 p-4 border-l-4 rounded shadow-lg max-w-sm z-50 ${getNotificationStyles()}`}
      role="alert"
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="font-medium">{notification.message}</p>
        </div>
        <button
          onClick={() => onRemove(notification.id)}
          className="ml-3 text-lg font-bold opacity-70 hover:opacity-100"
          aria-label="Close notification"
        >
          ×
        </button>
      </div>
    </div>
  );
}
