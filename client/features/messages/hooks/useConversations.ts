
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createConversation,
  getConversations,
} from "../api/message.api";
import { messageKeys } from "./message.keys";


export const useConversations = () => {
  return useQuery({
    queryKey: messageKeys.conversations(),
    queryFn: getConversations,
    staleTime: 30 * 1000,
  })
}

export const useCreateConversation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createConversation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: messageKeys.conversations()
      })
    }
  })
}