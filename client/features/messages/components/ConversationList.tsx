"use client";

import React, { useState } from 'react';
import { MessageCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

import { useConversations } from "../hooks/useConversations";
import type { Conversation } from "../types/message.types";
import ConversationItem from "./ConversationItem";

interface ConversationListProps {
  selectedConversationId: string | null;
  onSelectConversation: (conversation: Conversation) => void;
}

const ConversationList: React.FC<ConversationListProps> = (props) => {
  const { selectedConversationId, onSelectConversation } = props;
  const [search, setSearch] = useState("");

  const {
    data,
    isPending,
    isError,
    refetch,
  } = useConversations();

  const conversations = data?.data ?? [];

  const filteredConversations = conversations.filter(conversation => {
    const fullName = `${conversation.user.firstName} ${conversation.user.lastName}`;
    return fullName.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <aside className="flex h-full min-h-0 flex-col border-r bg-background">
      <div className="border-b p-5">
        <div className="mb-4">
          <h1 className="text-xl font-semibold">Messages</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your conversations
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search conversations..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {isPending && (
          <p className="p-4 text-center text-sm text-muted-foreground">
            Loading conversations...
          </p>
        )}

        {isError && (
          <div className="space-y-3 p-4 text-center">
            <p className="text-sm text-destructive">
              Unable to load conversations.
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="text-sm font-medium text-primary hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {!isPending && !isError && conversations.length === 0 && (
          <div className="flex flex-col items-center px-4 py-12 text-center">
            <MessageCircle className="mb-3 h-9 w-9 text-muted-foreground" />

            <p className="text-sm font-medium">
              No conversations yet
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Connect with someone to start a conversation.
            </p>
          </div>
        )}

        {!isPending &&
          !isError &&
          conversations.length > 0 &&
          filteredConversations.length === 0 && (
            <p className="p-4 text-center text-sm text-muted-foreground">
              No conversations match your search.
            </p>
          )}

        {!isPending &&
          !isError &&
          filteredConversations.map((conversation) => (
            <ConversationItem
              key={conversation.conversationId}
              conversation={conversation}
              isActive={
                selectedConversationId === conversation.conversationId
              }
              onClick={() => onSelectConversation(conversation)}
            />
          ))}
      </div>
    </aside>
  )
}

export default ConversationList