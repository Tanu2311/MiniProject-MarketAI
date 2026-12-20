import React, { useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Megaphone,
  AlertTriangle,
  Info,
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "Welcome to Marketing Dashboard",
    message: "Your dashboard is ready to manage marketing campaigns.",
    type: "info",
    time: "Just now",
    read: false,
  },
  {
    id: 2,
    title: "Campaign Reminder",
    message: "Review your active marketing campaigns regularly.",
    type: "campaign",
    time: "Today",
    read: false,
  },
  {
    id: 3,
    title: "Budget Monitoring",
    message: "Keep track of your campaign budgets and spending.",
    type: "warning",
    time: "Today",
    read: true,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("dashboardNotifications");
      return saved ? JSON.parse(saved) : initialNotifications;
    } catch {
      return initialNotifications;
    }
  });

  const saveNotifications = (updatedNotifications) => {
    setNotifications(updatedNotifications);

    localStorage.setItem(
      "dashboardNotifications",
      JSON.stringify(updatedNotifications)
    );
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAsRead = (id) => {
    const updated = notifications.map((notification) =>
      notification.id === id
        ? { ...notification, read: true }
        : notification
    );

    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((notification) => ({
      ...notification,
      read: true,
    }));

    saveNotifications(updated);
  };

  const deleteNotification = (id) => {
    const updated = notifications.filter(
      (notification) => notification.id !== id
    );

    saveNotifications(updated);
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all notifications?")) {
      saveNotifications([]);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "campaign":
        return <Megaphone size={20} />;
      case "warning":
        return <AlertTriangle size={20} />;
      default:
        return <Info size={20} />;
    }
  };

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated with your dashboard activities.</p>
        </div>

        <div className="notification-header-icon">
          <Bell size={28} />
          {unreadCount > 0 && (
            <span className="notification-count">{unreadCount}</span>
          )}
        </div>
      </div>

      <div className="notifications-toolbar">
        <div>
          <h2>All Notifications</h2>
          <p>{unreadCount} unread notification(s)</p>
        </div>

        <div className="notification-actions">
          <button
            className="notification-action-btn"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={16} />
            Mark all read
          </button>

          <button
            className="notification-action-btn delete-all"
            onClick={clearAll}
            disabled={notifications.length === 0}
          >
            <Trash2 size={16} />
            Clear all
          </button>
        </div>
      </div>

      <div className="notifications-list">
        {notifications.length === 0 ? (
          <div className="notifications-empty">
            <Bell size={40} />
            <h3>No notifications</h3>
            <p>You're all caught up!</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification-card ${
                notification.read ? "read" : "unread"
              }`}
            >
              <div className={`notification-icon ${notification.type}`}>
                {getIcon(notification.type)}
              </div>

              <div className="notification-content">
                <div className="notification-title-row">
                  <h3>{notification.title}</h3>

                  {!notification.read && (
                    <span className="unread-indicator">New</span>
                  )}
                </div>

                <p>{notification.message}</p>

                <span className="notification-time">
                  {notification.time}
                </span>
              </div>

              <div className="notification-card-actions">
                {!notification.read && (
                  <button
                    title="Mark as read"
                    onClick={() => markAsRead(notification.id)}
                  >
                    <Check size={17} />
                  </button>
                )}

                <button
                  title="Delete notification"
                  onClick={() => deleteNotification(notification.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notifications;