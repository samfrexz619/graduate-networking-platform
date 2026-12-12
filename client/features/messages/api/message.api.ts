import { apiRequest } from "@/lib/api";

import type {
  ConversationsResponse,
  CreateConversationResponse,
  MarkMessagesReadResponse,
  MessageResponse,
  MessagesQueryParams,
  MessagesResponse,
} from "../types/message.types";


export const getConversations = () => {
  return apiRequest<ConversationsResponse>("/conversations");
}

export const createConversation = (userId: string) => {
  return apiRequest<CreateConversationResponse>(
    `/conversations/${encodeURIComponent(userId)}`, {
    method: "POST"
  })
}

export const getMessages = (
  conversationId: string,
  params: MessagesQueryParams = {}
) => {
  const searchParams = new URLSearchParams();

  if (params.limit) {
    searchParams.set("limit", String(params.limit))
  }

  if (params.before) {
    searchParams.set("before", params.before);
  }

  const query = searchParams.toString();
  const endpoint = `/messages/${encodeURIComponent(conversationId)}/messages`;

  return apiRequest<MessagesResponse>(query ? `${endpoint}?${query}` : endpoint);
}

export const sendMessage = (conversationId: string, content: string) => {
  return apiRequest<MessageResponse>(`/messages/${encodeURIComponent(conversationId)}/messages`, {
    method: "POST",
    body: JSON.stringify({ content })
  })
}

export const markMessagesAsRead = (conversationId: string) => {
  return apiRequest<MarkMessagesReadResponse>(`/messages/${encodeURIComponent(conversationId)}/read`, {
    method: "PATCH"
  })
}