import mongoose, { Schema, Model } from "mongoose";
import type { INotification } from "../types/notification.types.js";


const notificationSchema = new Schema<INotification>({
  recipientId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  actorId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: false
  },
  type: {
    type: String,
    enum: [
      "connection_request",
      "connection_accepted",
      "job_match",
      "event_reminder",
      "profile_update",
      "account_verification",
    ], //satisfies NotificationType[],
    required: true
  },
  category: {
    type: String,
    enum: [
      "connections",
      "career",
      "events",
      "account"
    ],
    required: true
  },
  connectionId: {
    type: Schema.Types.ObjectId,
    ref: "Connection",
    required: false
  },
  metadata: {
    type: Schema.Types.Mixed,
    default: {},
  },
  read: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

notificationSchema.index({
  recipientId: 1,
  read: 1,
  createdAt: -1
});

notificationSchema.index({
  recipientId: 1,
  category: 1,
  createdAt: -1,
});

export const Notification: Model<INotification> = (mongoose.models.Notification as Model<INotification>) || mongoose.model<INotification>("Notification", notificationSchema);