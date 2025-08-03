import { useGetNotificationsQuery, useMarkAsReadMutation } from "@/Features/api/notificationApi.js";
import { Bell } from "lucide-react";
import { useState } from "react";

const NotificationBell = () => {
  const { data: notifications = [], isLoading } = useGetNotificationsQuery();
  const [markAsRead] = useMarkAsReadMutation();
  const [open, setOpen] = useState(false);

  const unread = notifications.filter(n => !n.read);

  const handleMarkAsRead = async (id) => {
    try {
      await markAsRead(id).unwrap();
      setOpen(false);
    } catch (err) {
      console.error("Failed to mark notification as read", err);
    }
  };

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative">
        <Bell />
        {unread.length > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1">
            {unread.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 bg-white shadow-lg border rounded-lg z-50 p-2">
          {isLoading ? (
            <p>Loading...</p>
          ) : notifications.length === 0 ? (
            <p className="text-center text-sm">No notifications</p>
          ) : (
            notifications.map((note) => (
              <div
                key={note._id}
                className={`p-2 mb-1 cursor-pointer rounded ${!note.read ? "bg-gray-100 font-medium" : ""}`}
                onClick={() => handleMarkAsRead(note._id)}
              >
                <div>{note.message}</div>
                <small className="text-xs text-gray-400">
                  {new Date(note.createdAt).toLocaleString()}
                </small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
