"use client";

import React from 'react';
import { cn } from 'cn';
import type { Message } from "../types/message.types";

interface MessageItemProps {
  message: Message;
  isOwnMessage: boolean;
}


const MessageItem: React.FC<MessageItemProps> = (props) => {
  const { message, isOwnMessage } = props;

  const time = new Date(message.createdAt).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div className={cn('flex w-full', isOwnMessage ? "justify-end" : "justify-start")}>
      <div className={cn("max-w-[75%] rounded-2xl px-4 py-2.5", isOwnMessage ? "rounded-br-sm bg-primary text-white" : "rounded-bl-sm bg-[#F1F5F9]")}>
        <p className="whitespace-pre-wrap wrap-break-word text-sm">
          {message.content}
        </p>

        <div className={cn("mt-1 flex items-center justify-end gap-1 text-[10px]",
          isOwnMessage
            ? "text-primary-foreground/70"
            : "text-muted-foreground")}>
          <span>{time}</span>
          {isOwnMessage && message.readAt && (
            <span title='Read'>Read</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default MessageItem;
