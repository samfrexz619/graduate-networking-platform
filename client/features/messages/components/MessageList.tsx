"use client";

import React, { useEffect, useMemo, useRef } from 'react';
import { useMessages } from "../hooks/useMessages";
import MessageItem from "./MessageItem";


interface MessageListProps {
  conversationId: string;
  currentUserId: string;
}

const MessageList: React.FC<MessageListProps> = (props) => {
  const { conversationId, currentUserId } = props;

  const scrollRef = useRef<HTMLDivElement>(null);
  const previousScrollHeight = useRef(0);
  const previousPageCount = useRef(0);

  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch, } = useMessages(conversationId);

  const messages = useMemo(() => {
    return data?.pages
      .slice()
      .reverse()
      .flatMap(page => page?.data) ?? [];
  }, [data]);

  useEffect(() => {
    const container = scrollRef.current;

    if (!container || !data) return;

    const pageCount = data.pages.length;

    if (pageCount > previousPageCount.current) {
      if (previousPageCount.current === 0) {
        // Initial load: start at the latest message.
        container.scrollTop = container.scrollHeight
      } else {
        // Older messages were loaded: preserve the visible position.
        container.scrollTop = container.scrollHeight - previousScrollHeight.current
      }

      previousPageCount.current = pageCount;
    }
  }, []);

  const handleLoadOlder = () => {
    if (!scrollRef.current || !hasNextPage || isFetchingNextPage) return;

    previousScrollHeight.current = scrollRef.current.scrollHeight;
    fetchNextPage();
  };

  if (isPending) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading messages...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3">
        <p className="text-sm text-destructive">
          Unable to load messages.
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="text-sm font-medium text-primary hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div ref={scrollRef}
      className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-muted/20 px-5 py-6">
      {hasNextPage && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleLoadOlder}
            disabled={isFetchingNextPage}
            className="text-xs font-medium text-primary hover:underline disabled:opacity-50"
          >
            {isFetchingNextPage
              ? "Loading older messages..."
              : "Load older messages"}
          </button>
        </div>
      )}
      {messages.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            No messages yet. Start the conversation!
          </p>
        </div>
      ) : (
        messages.map((message) => (
          <MessageItem
            key={message._id}
            message={message}
            isOwnMessage={message.senderId === currentUserId}
          />
        ))
      )
      }
    </div>
  );
}

export default MessageList;
