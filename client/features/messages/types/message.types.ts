
export interface ConversationUser {
  _id: string;
  firstName: string;
  lastName: string;
  headline: string | null;
  profilePicture: string | null;
}

export interface Conversation {
  conversationId: string;
  user: ConversationUser;
  lastMessage: string | null;
  lastMessageAt: string | null;
  createdAt: string;
  unreadCount: number;
}

export interface Message {
  _id: string;
  conversationId: string;
  senderId: string;
  content: string;
  readAt: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface MessagePagination {
  limit: number;
  hasMore: boolean;
  nextCursor: string | null;
}

export interface MessagesQueryParams {
  limit?: number;
  before?: string;
}

export interface MessagesResponse {
  success: boolean;
  data: Message[];
  pagination: MessagePagination;
}

export interface ConversationsResponse {
  success: boolean;
  data: Conversation[];
}

export interface MessageResponse {
  success: boolean;
  data: Message;
}

export interface CreateConversationResponse {
  success: boolean;
  data: {
    _id: string;
    participants: string[];
    participantKey: string;
    lastMessage?: string;
    lastMessageAt?: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface MarkMessagesReadResponse {
  success: boolean;
  data: {
    updatedCount: number;
  };
}
