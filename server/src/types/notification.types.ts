import type { Document, Types } from "mongoose";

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

export interface INotification extends Document {
  recipientId: Types.ObjectId;
  actorId?: Types.ObjectId;
  type: NotificationType;
  category: NotificationCategory;
  connectionId?: Types.ObjectId;
  read: boolean;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}