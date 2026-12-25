export type ConnectionStatus =
  | "none"
  | "outgoing_pending"
  | "incoming_pending"
  | "connected";

export type DiscoverableRole =
  | "student"
  | "graduate"
  | "mentor"
  | "recruiter";

export interface DiscoverPerson {
  userId: string;
  firstName: string;
  lastName: string;
  role: DiscoverableRole;
  headline: string | null;
  location: string | null;
  profilePicture: string | null;
  skills: string[];
  interests: string[];
  connectionStatus: ConnectionStatus;
  connectionId: string | null;

  // Available when the person comes from recommendations.
  matchScore?: number;
  matchReasons?: string[];
}

export interface DiscoverPeopleFilters {
  search?: string;
  role?: DiscoverableRole;
  location?: string;
  page?: number;
  limit?: number;
}

export interface DiscoverPeopleResponse {
  success: boolean;
  data: DiscoverPerson[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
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

export interface ConnectionRequestUser {
  _id: string;
  firstName: string;
  lastName: string;
  headline: string | null;
  profilePicture: string | null;
}

export interface IncomingConnectionRequest {
  connectionId: string;
  user: ConnectionRequestUser;
  createdAt: string;
}

export interface OutgoingConnectionRequest {
  connectionId: string;
  user: ConnectionRequestUser;
  createdAt: string;
}

export interface PendingConnectionsResponse {
  success: boolean;
  data: {
    incoming: IncomingConnectionRequest[];
    outgoing: OutgoingConnectionRequest[];
  };
}

export interface NetworkingRecommendationsResponse {
  success: boolean;
  data: DiscoverPerson[];
  total: number;
  message?: string;
}


