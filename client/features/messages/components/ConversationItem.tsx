"use client";
import React from 'react';
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Conversation } from "../types/message.types";
import {
  formatConversationTime,
  getUserInitials,
} from "../utils/message.utils";



interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}

const ConversationItem: React.FC<ConversationItemProps> = (props) => {

  const { conversation, isActive, onClick } = props;

  const { user, lastMessage, lastMessageAt, unreadCount } = conversation;
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors",
        isActive
          ? "bg-primary/10"
          : "hover:bg-muted/70"
      )}
    >
      <Avatar className="h-11 w-11 shrink-0">
        <AvatarImage
          src={user.profilePicture ?? undefined}
          alt={fullName}
        />
        <AvatarFallback>
          {getUserInitials(user.firstName, user.lastName)}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p
            className={cn(
              "truncate text-sm",
              unreadCount > 0 ? "font-bold text-foreground" : "font-semibold"
            )}
          >
            {fullName}
          </p>
          {/* <p className="truncate text-sm font-semibold">
            {fullName}
          </p> */}

          <span className="shrink-0 text-xs text-muted-foreground">
            {formatConversationTime(lastMessageAt)}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2">
          <p className={cn(
            "min-w-0 truncate text-xs",
            unreadCount > 0
              ? "font-medium text-foreground"
              : "text-muted-foreground"
          )}>
            {lastMessage || user.headline || "Start a conversation"}
          </p>
          {unreadCount > 0 && (
            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-semibold text-white">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}

export default ConversationItem;