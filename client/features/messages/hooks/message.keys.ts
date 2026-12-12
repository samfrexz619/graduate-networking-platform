
export const messageKeys = {
  all: ["messages"] as const,

  conversations: () =>
    [...messageKeys.all, "conversations"] as const,

  conversation: (conversationId: string) =>
    [...messageKeys.all, "conversation", conversationId] as const,

  messages: (conversationId: string) =>
    [...messageKeys.all, "messages", conversationId] as const
}