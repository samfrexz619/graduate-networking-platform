import { Types } from "mongoose";
import { Notification } from "../models/Notification.js";
import type {
  NotificationCategory,
  NotificationType,
  INotification,
} from "../types/notification.types.js";


interface CreateNotificationInput {
  recipientId: Types.ObjectId | string;
  type: NotificationType;
  actorId?: Types.ObjectId | string;
  connectionId?: Types.ObjectId | string;
  metadata?: Record<string, unknown>;
}

const notificationCategoryMap: Record<
  NotificationType,
  NotificationCategory
> = {
  connection_request: "connections",
  connection_accepted: "connections",
  job_match: "career",
  event_reminder: "events",
  profile_update: "account",
  account_verification: "account"
}

export const createNotification = async (
  input: CreateNotificationInput
): Promise<INotification> => {

  const category = notificationCategoryMap[input.type];

  const notification = await Notification.create({
    recipientId: input.recipientId,
    type: input.type,
    category,
    ...(input.actorId !== undefined && { actorId: input.actorId }),
    ...(input.connectionId !== undefined && {
      connectionId: input.connectionId,
    }),
    ...(input.metadata !== undefined && { metadata: input.metadata }),
  });

  return notification;
}