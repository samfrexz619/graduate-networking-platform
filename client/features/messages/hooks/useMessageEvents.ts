
"use client";

import { useEffect } from "react";
import { useQueryClient, type InfiniteData } from "@tanstack/react-query";

import { socket } from "../lib/socket";
import { messageKeys } from "./message.keys";
import { markMessagesAsRead } from "../api/message.api";

import type {
  Conversation,
  ConversationsResponse,
  Message,
  MessagesResponse,
} from "../types/message.types";

interface MessageReadEvent {
  conversationId: string;
  userId: string;
  readAt: string;
}

export const useMessageEvents = (
  conversationId: string | null,
  currentUserId: string
) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!currentUserId) return;

    const updateConversationCache = (
      message: Message,
      unreadCount?: number
    ) => {
      queryClient.setQueryData<ConversationsResponse>(
        messageKeys.conversations(),
        (oldData) => {
          if (!oldData) return oldData;

          const updatedConversations = oldData.data.map(
            (conversation: Conversation) =>
              conversation.conversationId === message.conversationId
                ? {
                  ...conversation,
                  lastMessage: message.content,
                  lastMessageAt: message.createdAt,
                  ...(unreadCount !== undefined && { unreadCount }),
                }
                : conversation
          );

          return {
            ...oldData,
            data: updatedConversations.sort(
              (a, b) =>
                new Date(b.lastMessageAt ?? b.createdAt).getTime() -
                new Date(a.lastMessageAt ?? a.createdAt).getTime()
            ),
          };
        }
      );
    };

    const updateUnreadCount = (
      targetConversationId: string,
      unreadCount: number
    ) => {
      queryClient.setQueryData<ConversationsResponse>(
        messageKeys.conversations(),
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            data: oldData.data.map((conversation) =>
              conversation.conversationId === targetConversationId
                ? { ...conversation, unreadCount }
                : conversation
            ),
          };
        }
      );
    };

    const handleNewMessage = async (message: Message) => {
      const isIncoming = message.senderId !== currentUserId;
      const isActiveConversation =
        message.conversationId === conversationId;
      const shouldMarkAsRead =
        isIncoming &&
        isActiveConversation &&
        document.visibilityState === "visible";

      // Update the message history only for the active conversation.
      if (isActiveConversation) {
        queryClient.setQueryData<InfiniteData<MessagesResponse>>(
          messageKeys.messages(message.conversationId),
          (oldData) => {
            if (!oldData) return oldData;

            const alreadyExists = oldData.pages.some((page) =>
              page.data.some((item) => item._id === message._id)
            );

            if (alreadyExists) return oldData;

            const pages = [...oldData.pages];

            pages[0] = {
              ...pages[0],
              data: [...pages[0].data, message],
            };

            return {
              ...oldData,
              pages,
            };
          }
        );
      }

      // Update the preview and unread count for the actual conversation.
      if (isIncoming && !shouldMarkAsRead) {
        queryClient.setQueryData<ConversationsResponse>(
          messageKeys.conversations(),
          (oldData) => {
            if (!oldData) return oldData;

            const updatedConversations = oldData.data.map(
              (conversation) =>
                conversation.conversationId === message.conversationId
                  ? {
                    ...conversation,
                    lastMessage: message.content,
                    lastMessageAt: message.createdAt,
                    unreadCount: conversation.unreadCount + 1,
                  }
                  : conversation
            );

            return {
              ...oldData,
              data: updatedConversations.sort(
                (a, b) =>
                  new Date(b.lastMessageAt ?? b.createdAt).getTime() -
                  new Date(a.lastMessageAt ?? a.createdAt).getTime()
              ),
            };
          }
        );
      } else {
        updateConversationCache(
          message,
          shouldMarkAsRead ? 0 : undefined
        );
      }

      // Automatically mark incoming messages as read when
      // the user is viewing that conversation.
      if (shouldMarkAsRead) {
        try {
          await markMessagesAsRead(message.conversationId);

          const readAt = new Date().toISOString();

          queryClient.setQueryData<InfiniteData<MessagesResponse>>(
            messageKeys.messages(message.conversationId),
            (oldData) => {
              if (!oldData) return oldData;

              return {
                ...oldData,
                pages: oldData.pages.map((page) => ({
                  ...page,
                  data: page.data.map((item) =>
                    item.senderId !== currentUserId && !item.readAt
                      ? { ...item, readAt }
                      : item
                  ),
                })),
              };
            }
          );

          updateUnreadCount(message.conversationId, 0);
        } catch (error) {
          console.error(
            "Unable to automatically mark messages as read:",
            error
          );
        }
      }
    };

    const handleMessageRead = (event: MessageReadEvent) => {
      if (event.conversationId !== conversationId) return;
      if (event.userId === currentUserId) return;

      queryClient.setQueryData<InfiniteData<MessagesResponse>>(
        messageKeys.messages(event.conversationId),
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              data: page.data.map((message) =>
                message.senderId === currentUserId && !message.readAt
                  ? { ...message, readAt: event.readAt }
                  : message
              ),
            })),
          };
        }
      );
    };

    socket.on("new_message", handleNewMessage);
    socket.on("message_read", handleMessageRead);

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("message_read", handleMessageRead);
    };
  }, [conversationId, currentUserId, queryClient]);
};
