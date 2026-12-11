"use client";

import React from 'react';
import { Check } from 'lucide-react';
import { cn } from 'cn';

import type { Notification } from "../types/notification.types";
import {
  getNotificationInitials,
  getNotificationMessage,
  getNotificationRelativeTime,
} from "../utils/notification.utils";




interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (notificationId: string) => void;
  isMarkingAsRead?: boolean;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onMarkAsRead, isMarkingAsRead }) => {

  const isUnread = !notification.read;
  return (
    <article className={cn(
      "flex gap-4 border-b border-gray-100 p-5 transition-colors",
      isUnread ? "bg-purple-50/40" : "bg-white",
      "hover:bg-gray-50"
    )}>
      {/* actor avatar */}
      <div className="relative shrink-0">
        {notification.actor?.profilePicture ? (
          <img
            src={notification.actor.profilePicture}
            alt={`${notification.actor.firstName} ${notification.actor.lastName}`}
            className="h-11 w-11 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-sm font-semibold text-purple-700">
            {getNotificationInitials(notification)}
          </div>
        )}
      </div>

      {/* notification content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-6 text-gray-700">
          {getNotificationMessage(notification)}
        </p>

        {notification.actor?.headline && (
          <p className="mt-1 truncate text-xs text-gray-500">
            {notification.actor.headline}
          </p>
        )}
        <div className="mt-2 flex items-center gap-3">
          <span className="text-xs text-gray-400">
            {getNotificationRelativeTime(notification.createdAt)}
          </span>

          {isUnread && (
            <span className="h-2 w-2 rounded-full bg-purple-600" />
          )}
        </div>
      </div>

      {/* Mark as read */}
      {isUnread && (
        <button
          type="button"
          aria-label="Mark notification as read"
          title="Mark as read"
          disabled={isMarkingAsRead}
          onClick={() => onMarkAsRead(notification._id)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-purple-100 hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Check className="h-4 w-4" />
        </button>
      )}
    </article>
  )
}

export default NotificationItem