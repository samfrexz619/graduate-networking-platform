import type { Types } from "mongoose";


export const ConnectionStatusValues = [
  "pending",
  "accepted",
  "rejected",
  "removed",
] as const;

export type ConnectionStatus = typeof ConnectionStatusValues[number];


export interface IConnection {
  _id: Types.ObjectId;
  senderId: Types.ObjectId;
  receiverId: Types.ObjectId;
  status: ConnectionStatus;
  createdAt: Date;
  updatedAt: Date;
  acceptedAt: Date | undefined;
}

export type PopulatedUser = {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
};