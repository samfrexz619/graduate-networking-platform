"use client";
import React from 'react'

import type { Notification } from "../types/notification.types";
import NotificationItem from "./NotificationItem";



interface NotificationListProps {
  notifications: Notification[];
  onMarkAsRead: (notificationId: string) => void;
  isMarkingAsRead: boolean;
}

const NotificationList: React.FC<NotificationListProps> = ({ notifications, onMarkAsRead, isMarkingAsRead }) => {

  if (!notifications.length) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100">
          <span className="text-2xl">🔔</span>
        </div>

        <h3 className="text-base font-semibold text-gray-900">
          You're all caught up!
        </h3>

        <p className="mt-2 max-w-sm text-sm text-gray-500">
          You don't have any notifications here yet.
          We'll let you know when something happens.
        </p>
      </div>
    );
  }

  return (
    <div>
      {notifications.map((notification) => (
        <NotificationItem
          key={notification._id}
          notification={notification}
          onMarkAsRead={onMarkAsRead}
          isMarkingAsRead={isMarkingAsRead}
        />
      ))}
    </div>
  )
}

export default NotificationList;