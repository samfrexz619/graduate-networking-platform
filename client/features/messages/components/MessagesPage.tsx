"use client";

import React, { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";


import { useConversations } from "../hooks/useConversations";
import type { Conversation } from "../types/message.types";

import ConversationList from "./ConversationList";
import ChatWindow from "./ChatWindow";
import { useSocketConnection } from "../hooks/useSocketConnection";



const MessagesPage: React.FC = () => {

  useSocketConnection();

  const searchParams = useSearchParams();
  const requestedConversationId = searchParams.get("conversationId");

  const [selectedConversationId, setSelectedConversationId] =
    useState<string | null>(null);

  const { data, isFetching } = useConversations();

  // Tracks which URL conversation has already been applied.
  const appliedConversationId = useRef<string | null>(null);

  const conversations = data?.data ?? [];

  useEffect(() => {
    if (requestedConversationId) {
      // Do not repeatedly override the user's manual selection.
      if (appliedConversationId.current === requestedConversationId) {
        return;
      }

      const requestedConversation = conversations.find(
        (conversation) =>
          conversation.conversationId === requestedConversationId
      );

      if (requestedConversation) {
        setSelectedConversationId(requestedConversation.conversationId);
        appliedConversationId.current = requestedConversationId;
        return;
      }

      // Wait for the conversations request to finish before
      // deciding that the requested conversation is unavailable.
      if (isFetching) return;

      appliedConversationId.current = requestedConversationId;
      return;
    }

    // Normal Messages page behaviour when no conversation is in the URL.
    if (!selectedConversationId && conversations.length > 0) {
      setSelectedConversationId(conversations[0].conversationId);
    }

  }, [conversations, selectedConversationId, isFetching, requestedConversationId]);

  const selectedConversation: Conversation | null =
    conversations.find(conversation => conversation.conversationId === selectedConversationId) ?? null;
  return (
    <div className="h-[calc(100dvh-8rem)] min-h-125 overflow-hidden rounded-xl border border-border">
      <div className="grid h-full grid-cols-1 md:grid-cols-[340px_minmax(0,1fr)]">
        <ConversationList
          selectedConversationId={selectedConversationId}
          onSelectConversation={(conversation) =>
            setSelectedConversationId(conversation.conversationId)
          }
        />

        <main className="hidden min-h-0 md:block bg-white">
          <ChatWindow conversation={selectedConversation} />

        </main>
      </div>
    </div>
  )
}

export default MessagesPage