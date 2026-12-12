import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getMessages,
  markMessagesAsRead,
  sendMessage,
} from "../api/message.api";

import { messageKeys } from "./message.keys";


const MESSAGE_PAGE_SIZE = 30;


export const useMessages = (conversationId: string) => {
  return useInfiniteQuery({
    queryKey: messageKeys.messages(conversationId),

    queryFn: ({ pageParam }) =>
      getMessages(conversationId, {
        limit: MESSAGE_PAGE_SIZE,
        before: pageParam
      }),

    initialPageParam: undefined as string | undefined,

    getNextPageParam: (lastPage) => {
      if (!lastPage.pagination.hasMore) {
        return undefined;
      }

      return lastPage.pagination.nextCursor ?? undefined;
    },

    enabled: Boolean(conversationId)
  })
}

export const useSendMessage = (conversationId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) =>
      sendMessage(conversationId, content),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: messageKeys.messages(conversationId)
      });

      queryClient.invalidateQueries({
        queryKey: messageKeys.conversations()
      })
    }
  })
}

export const useMarkMessagesAsRead = (conversationId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => markMessagesAsRead(conversationId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: messageKeys.messages(conversationId),
      });

      queryClient.invalidateQueries({
        queryKey: messageKeys.conversations(),
      });
    },
  })
}