"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Bell, CheckCheck } from 'lucide-react';



interface NotificationsHeaderProps {
  unreadCount: number;
  onMarkAllAsRead: () => void;
  isMarkingAllAsRead: boolean;
}

const NotificationsHeader: React.FC<NotificationsHeaderProps> = ({ unreadCount, onMarkAllAsRead, isMarkingAllAsRead }) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <Bell className="h-6 w-6 text-purple-600" />
          <h1 className="text-2xl font-bold text-gray-900">
            Notifications
          </h1>
        </div>

        <p className="mt-1 text-sm text-gray-500">
          Stay updated with your professional network.
        </p>

        <p className="mt-2 text-sm font-medium text-purple-700">
          {unreadCount} unread {unreadCount === 1 ? "notification" : "notifications"}
        </p>
      </div>

      <Button
        variant="outline"
        onClick={onMarkAllAsRead}
        disabled={unreadCount === 0 || isMarkingAllAsRead}
        className="gap-2 border-purple-200 text-purple-700 hover:bg-purple-50"
      >
        <CheckCheck className="h-4 w-4" />
        {isMarkingAllAsRead ? "Updating..." : "Mark all as read"}
      </Button>
    </div>
  )
}

export default NotificationsHeader