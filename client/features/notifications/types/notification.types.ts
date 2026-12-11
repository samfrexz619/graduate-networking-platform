
export type NotificationType =
  | "connection_request"
  | "connection_accepted"
  | "job_match"
  | "event_reminder"
  | "profile_update"
  | "account_verification";

export type NotificationCategory =
  | "connections"
  | "career"
  | "events"
  | "account";

export type NotificationCategoryFilter =
  | "all"
  | NotificationCategory;

export interface NotificationActor {
  _id: string;
  firstName: string;
  lastName: string;
  headline: string | null;
  profilePicture: string | null;
}

export interface Notification {
  _id: string;
  type: NotificationType;
  category: NotificationCategory;
  actor: NotificationActor | null;
  connectionId?: string;
  read: boolean;
  createdAt: string;
}

export interface NotificationPagination {
  currentPage: number;
  limit: number;
  totalNotifications: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface NotificationsResponse {
  success: boolean;
  data: Notification[];
  pagination: NotificationPagination;
}

export interface NotificationQueryParams {
  page?: number;
  limit?: number;
  category?: NotificationCategoryFilter;
}

export interface UnreadNotificationCountResponse {
  success: boolean;
  data: {
    unreadCount: number;
  };
}
