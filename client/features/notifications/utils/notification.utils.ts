import type {
  Notification,
  NotificationType,
} from "../types/notification.types";


export function getNotificationMessage(notification: Notification): string {
  const actorName = notification.actor
    ? `${notification.actor.firstName} ${notification.actor.lastName}`
    : "Someone";

  const messages: Record<NotificationType, string> = {
    connection_request: `${actorName} sent you a connection request.`,
    connection_accepted: `${actorName} accepted your connection request.`,
    job_match: "A new job opportunity matches your career interests.",
    event_reminder: "You have an upcoming career event.",
    profile_update: "There is an update related to your profile.",
    account_verification: "Your account verification requires your attention.",
  }

  return messages[notification.type];
}

export function getNotificationInitials(notification: Notification): string {
  if (!notification.actor) return "OG";

  return `${notification.actor.firstName.charAt(0)}${notification.actor.lastName.charAt(0)}`.toUpperCase();
}

export function getNotificationRelativeTime(createdAt: string): string {
  const date = new Date(createdAt);
  const now = new Date();

  const difference = Math.max(0, now.getTime() - date.getTime());
  const minutes = Math.floor(difference / 60000);
  const hours = Math.floor(difference / 3600000);
  const days = Math.floor(difference / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== now.getFullYear()
      ? "numeric"
      : undefined,
  })
}