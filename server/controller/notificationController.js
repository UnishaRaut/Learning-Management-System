import { Notification } from "../models/notificationModel.js";

// Get all notifications for user
export const getNotifications = async (req, res) => {
  try {
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};

// Mark one notification as read
export const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: "Failed to update notification" });
  }
};
