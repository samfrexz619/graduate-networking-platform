"use client";

import React, { useState } from 'react';

import {
  useNotifications,
  useUnreadNotificationCount,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
} from "../hooks/useNotifications";

import type {
  NotificationCategoryFilter,
} from "../types/notification.types";
import NotificationsHeader from './NotificationsHeader';
import NotificationTabs from './NotificationTabs';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NotificationPagination from './NotificationPagination';
import NotificationList from './NotificationList';


const PAGE_SIZE = 10;

const NotificationsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<NotificationCategoryFilter>("all");

  const [currentPage, setCurrentPage] = useState(1);

  // Fetch notifications
  const {
    data: notificationsData,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useNotifications({
    page: currentPage,
    limit: PAGE_SIZE,
    category: activeCategory,
  });

  // Fetch unread count
  const { data: unreadData } = useUnreadNotificationCount();

  // Mutations
  const markAsReadMutation = useMarkNotificationAsRead();
  const markAllAsReadMutation = useMarkAllNotificationsAsRead();

  const unreadCount = unreadData?.data.unreadCount ?? 0;

  const handleCategoryChange = (category: NotificationCategoryFilter) => {
    setActiveCategory(category);
    setCurrentPage(1);
  }

  const handleMarkAsRead = (notificationId: string) => {
    markAsReadMutation.mutate(notificationId);
  }

  const handleMarkAllAsRead = () => {
    markAllAsReadMutation.mutate();
  }
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <NotificationsHeader
        unreadCount={unreadCount}
        onMarkAllAsRead={handleMarkAllAsRead}
        isMarkingAllAsRead={markAllAsReadMutation.isPending}
      />

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="px-5 pt-5">
          <NotificationTabs
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        {isPending && (
          <div className="flex items-center justify-center py-16">
            <RefreshCw className="h-5 w-5 animate-spin text-purple-600" />
            <span className="ml-3 text-sm text-gray-500">
              Loading notifications...
            </span>
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
            <p className="text-sm text-red-600">
              {error instanceof Error
                ? error.message
                : "Unable to load notifications."}
            </p>

            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
            >
              Try again
            </Button>
          </div>
        )}

        {!isPending && !isError && notificationsData && (
          <>
            <NotificationList
              notifications={notificationsData.data}
              onMarkAsRead={handleMarkAsRead}
              isMarkingAsRead={markAsReadMutation.isPending}
            />

            {notificationsData.pagination && (
              <NotificationPagination
                pagination={notificationsData.pagination}
                onPageChange={setCurrentPage}
                isLoading={isFetching}
              />
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default NotificationsPage;