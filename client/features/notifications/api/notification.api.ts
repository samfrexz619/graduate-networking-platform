import { apiRequest } from "@/lib/api";
import { NotificationQueryParams, NotificationsResponse, UnreadNotificationCountResponse } from "../types/notification.types";


export async function getNotifications(
  params: NotificationQueryParams = {}
): Promise<NotificationsResponse> {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) {
    searchParams.set("page", String(params.page));
  }

  if (params.limit !== undefined) {
    searchParams.set("limit", String(params.limit));
  }

  if (params.category && params.category !== "all") {
    searchParams.set("category", params.category);
  }

  const queryString = searchParams.toString();

  return apiRequest<NotificationsResponse>(`/notifications/${queryString ? `?${queryString}` : ""}`, {
    method: "GET"
  })
}

export async function getUnreadNotificationCount() {
  return apiRequest<UnreadNotificationCountResponse>(`/notications/unread-count`, {
    method: "GET"
  })
}

export async function markNotificationAsRead(
  notificationId: string
) {
  return apiRequest<{ success: boolean; message: string }>(
    `/notifications/${notificationId}/read`,
    {
      method: "PATCH",
    }
  );
}

export async function markAllNotificationsAsRead() {
  return apiRequest<{
    success: boolean;
    message: string;
    updatedCount: number;
  }>("/notifications/read-all", {
    method: "PATCH",
  });
}