"use client";
import React, { useEffect } from 'react'
import { MessageCircle } from 'lucide-react';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import type { Conversation } from "../types/message.types";
import { getUserInitials } from "../utils/message.utils";
import MessageList from './MessageList';
import MessageComposer from './MessageComposer';
import { useAuth } from '@/hooks/queries/useAuth';
import { useMarkMessagesAsRead } from '../hooks/useMessages';
import { useConversationSocket } from "../hooks/useConversationSocket";
import { useMessageEvents } from "../hooks/useMessageEvents";

interface ChatWindowProps {
  conversation: Conversation | null;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ conversation }) => {

  const { user } = useAuth();

  const conversationId = conversation?.conversationId ?? "";
  useConversationSocket(conversationId || null);
  useMessageEvents(conversationId || null, user?._id ?? "");
  const { mutate: markAsRead } = useMarkMessagesAsRead(conversationId);

  useEffect(() => {
    if (!conversationId) {
      markAsRead()
    }
  }, [conversationId, markAsRead])


  if (!conversation) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-muted/20 p-6 text-center">
        <div className="mb-4 rounded-full bg-primary/10 p-5">
          <MessageCircle className="h-8 w-8 text-primary" />
        </div>

        <h2 className="text-lg font-semibold">
          Your messages
        </h2>

        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Select a conversation to start messaging.
        </p>
      </div>
    );
  }

  if (!user?._id) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading your account...
        </p>
      </div>
    );
  }

  const { user: recipient } = conversation;
  const fullName = `${recipient.firstName} ${recipient.lastName}`;

  return (
    <div className="flex h-full flex-col">
      {/* Chat header */}
      <header className="flex items-center gap-3 border-b px-5 py-4">
        <Avatar className="h-10 w-10">
          <AvatarImage
            src={recipient.profilePicture ?? undefined}
            alt={fullName}
          />

          <AvatarFallback>
            {getUserInitials(recipient.firstName, recipient.lastName)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold">
            {fullName}
          </h2>

          <p className="truncate text-xs text-muted-foreground">
            {recipient.headline || "Orbit-Grad member"}
          </p>
        </div>
      </header>

      {/* Messages will be rendered here */}
      <div className="flex min-h-0 flex-1 items-center justify-center bg-white">
        <p className="text-sm text-muted-foreground">
          Your conversation with {recipient.firstName}
        </p>
      </div>

      {/* Message composer will be added here */}
      <MessageList
        conversationId={conversationId}
        currentUserId={user._id}
      />

      <MessageComposer conversationId={conversationId} />
    </div>
  )
}

export default ChatWindow