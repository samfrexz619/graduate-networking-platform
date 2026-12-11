"use client";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type {
  NotificationQueryParams,
  NotificationsResponse,
  UnreadNotificationCountResponse,
} from "../types/notification.types";
import { getNotifications, getUnreadNotificationCount, markAllNotificationsAsRead, markNotificationAsRead } from "../api/notification.api";



// query keys
export const notificationKeys = {
  all: ["notifications"] as const,

  lists: () => [...notificationKeys.all, "list"] as const,

  list: (params: NotificationQueryParams) =>
    [...notificationKeys.lists(), params] as const,

  unreadCount: () => [...notificationKeys.all, "unreadCount"] as const
}

export function useNotifications(
  params: NotificationQueryParams = {}
) {
  return useQuery({
    queryKey: notificationKeys.list(params),
    queryFn: () => getNotifications(params),
    placeholderData: (previousData) => previousData
  })
}

// ----------------------------------
// Fetch unread notification count
// ----------------------------------
export function useUnreadNotificationCount() {
  return useQuery({
    queryKey: notificationKeys.unreadCount(),
    queryFn: getUnreadNotificationCount,
  })
}

// Mark one notification as read
export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markNotificationAsRead,

    onMutate: async (notificationId) => {
      await Promise.all([
        queryClient.cancelQueries({
          queryKey: notificationKeys.lists(),
        }),
        queryClient.cancelQueries({
          queryKey: notificationKeys.unreadCount(),
        }),
      ]);

      //   // Snapshot existing cache data for rollback
      const previousNotifications = queryClient.getQueriesData<NotificationsResponse>({
        queryKey: notificationKeys.lists()
      });

      const previousUnreadCount =
        queryClient.getQueryData<UnreadNotificationCountResponse>(
          notificationKeys.unreadCount()
        );

      // Check whether this notification is currently unread
      const wasRead = previousNotifications.some(([, cachedData]) =>
        cachedData?.data.some(notification =>
          notification._id === notificationId && !notification.read
        )
      );

      //   // Optimistically update all cached notification lists
      queryClient.setQueriesData<NotificationsResponse>(
        { queryKey: notificationKeys.lists() },
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            data: oldData.data.map(notififcation =>
              notififcation._id === notificationId
                ? { ...notififcation, read: true }
                : notififcation
            )
          }
        }
      );

      if (wasRead && previousUnreadCount) {
        queryClient.setQueryData<UnreadNotificationCountResponse>(
          notificationKeys.unreadCount(),
          {
            ...previousUnreadCount,
            data: {
              unreadCount: Math.max(
                0,
                previousUnreadCount.data.unreadCount - 1
              )
            }
          }
        )
      }

      return {
        previousNotifications,
        previousUnreadCount
      }
    },

    onError: (_error, _notificationId, context) => {
      context?.previousNotifications?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      })

      if (context?.previousUnreadCount) {
        queryClient.setQueryData(
          notificationKeys.unreadCount(),
          context.previousUnreadCount
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: notificationKeys.lists()
      });

      queryClient.invalidateQueries({
        queryKey: notificationKeys.unreadCount()
      })
    }
  })
}

// Mark all notifications as read
export function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAllNotificationsAsRead,

    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: notificationKeys.lists()
      });

      await queryClient.cancelQueries({
        queryKey: notificationKeys.unreadCount()
      });

      const previousNotifications =
        queryClient.getQueriesData<NotificationsResponse>({
          queryKey: notificationKeys.lists(),
        });

      const previousUnreadCount =
        queryClient.getQueryData<UnreadNotificationCountResponse>(
          notificationKeys.unreadCount()
        );

      queryClient.setQueriesData<NotificationsResponse>(
        { queryKey: notificationKeys.lists() },
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            data: oldData.data.map(notification => ({
              ...notification,
              read: true
            }))
          }
        }
      );

      queryClient.setQueryData<UnreadNotificationCountResponse>(
        notificationKeys.unreadCount(),
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            data: { unreadCount: 0 }
          }
        }
      );

      return {
        previousNotifications,
        previousUnreadCount
      }
    },

    onError: (_error, _notificationId, context) => {
      context?.previousNotifications.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });

      if (context?.previousUnreadCount) {
        queryClient.setQueryData(
          notificationKeys.unreadCount(),
          context.previousUnreadCount
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: notificationKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: notificationKeys.unreadCount(),
      });
    }
  })
}


/**
 * components/
    │   ├── NotificationsPage.tsx
    │   ├── NotificationsHeader.tsx
    │   ├── NotificationTabs.tsx
    │   ├── NotificationList.tsx
    │   ├── NotificationItem.tsx
    │   ├── NotificationEmptyState.tsx
    │   ├── NotificationPagination.tsx
    │   └── NotificationPreferences.tsx
 */