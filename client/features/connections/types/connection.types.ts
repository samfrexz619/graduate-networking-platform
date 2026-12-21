
export interface ConnectedUser {
  _id: string;
  firstName: string;
  lastName: string;
  headline: string | null;
  profilePicture: string | null;
}

export interface Connection {
  connectionId: string;
  user: ConnectedUser;
  connectedAt: string;
}

export interface ConnectionsResponse {
  success: boolean;
  data: Connection[];
}
