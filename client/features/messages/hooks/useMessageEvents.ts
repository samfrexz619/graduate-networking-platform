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
    if (!conversationId || !currentUserId) return;

    const handleNewMessage = async (message: Message) => {

      queryClient.setQueryData<InfiniteData<MessagesResponse>>(
        messageKeys.messages(conversationId),
        (oldData) => {
          if (!oldData) return oldData;

          // Prevent duplicate messages.
          const alreadyExists = oldData.pages.some((page) =>
            page.data.some(item => item?._id === message._id)
          );

          if (alreadyExists) return oldData;

          const pages = [...oldData.pages];

          // The first page contains the latest messages.
          pages[0] = {
            ...pages[0],
            data: [...pages[0].data, message]
          };

          return {
            ...oldData,
            pages
          }
        }
      );
      // Keep the conversation preview up to date.
      queryClient.setQueryData<ConversationsResponse>(
        messageKeys.conversations(),
        (oldData) => {
          if (!oldData) return oldData;

          const updatedConversations = oldData.data.map(
            (conversation: Conversation) =>
              conversation.conversationId === conversationId
                ? {
                  ...conversation,
                  lastMessage: message.content,
                  lastMessageAt: message.createdAt
                }
                : conversation
          );
          return {
            ...oldData,
            data: updatedConversations.sort(
              (a, b) =>
                new Date(b.lastMessageAt ?? b.createdAt).getTime() -
                new Date(a.lastMessageAt ?? a.createdAt).getTime()
            )
          }
        }
      );

      // Only mark messages sent by the other participant as read.
      if (message.senderId !== currentUserId && document.visibilityState === "visible") {
        try {
          await markMessagesAsRead(conversationId);

          // Synchronise the received messages in the local cache.
          const readAt = new Date().toISOString();

          queryClient.setQueryData<
            InfiniteData<MessagesResponse>
          >(
            messageKeys.messages(conversationId),
            (oldData) => {
              if (!oldData) return oldData;

              return {
                ...oldData,
                pages: oldData.pages.map(page => ({
                  ...page,
                  data: page.data.map(item =>
                    item.senderId !== currentUserId && !item.readAt
                      ? {
                        ...item,
                        readAt
                      }
                      : item
                  )
                }))
              }
            }
          )
        } catch (error) {
          console.error("Unable to automatically mark messages as read:", error);
        }
      }

    };

    const handleMessageRead = (event: MessageReadEvent) => {
      if (event.conversationId !== conversationId) return;

      // Only update our own sent messages.
      // The other participant is the one who has read them.
      if (event.userId === currentUserId) return;

      queryClient.setQueryData<
        InfiniteData<MessagesResponse>
      >(
        messageKeys.messages(conversationId),
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map(page => ({
              ...page,
              data: page.data.map(message =>
                message.senderId === currentUserId &&
                  !message.readAt
                  ? {
                    ...message,
                    readAt: event.readAt
                  }
                  : message
              )
            }))
          }
        }
      )
    }

    socket.on("new_message", handleNewMessage);
    socket.on("message_read", handleMessageRead);

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("message_read", handleMessageRead);
    }
  }, [conversationId, currentUserId, queryClient])
}