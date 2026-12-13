"use client";

import React, { useEffect, useState } from "react";

import { useConversations } from "../hooks/useConversations";
import type { Conversation } from "../types/message.types";

import ConversationList from "./ConversationList";
import ChatWindow from "./ChatWindow";
import { useSocketConnection } from "../hooks/useSocketConnection";



const MessagesPage: React.FC = () => {

  useSocketConnection();

  const [selectedConversationId, setSelectedConversationId] =
    useState<string | null>(null);

  const { data } = useConversations();

  const conversations = data?.data ?? [];

  useEffect(() => {
    if (!selectedConversationId && conversations.length > 0) {
      setSelectedConversationId(conversations[0].conversationId)
    }
  }, [conversations, selectedConversationId]);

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