"use client";

import React, { SyntheticEvent, useState } from 'react';
import { Send } from 'lucide-react';
import { useSendMessage } from "../hooks/useMessages";
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';




interface MessageComposerProps {
  conversationId: string;
  onMessageSent?: () => void;
}
const MessageComposer: React.FC<MessageComposerProps> = (props) => {
  const { conversationId, onMessageSent } = props;
  const [content, setContent] = useState("");

  const { mutate: sendMessage, isPending } = useSendMessage(conversationId);

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent || isPending) return;

    sendMessage(trimmedContent, {
      onSuccess: () => {
        setContent("");
        onMessageSent?.()
      }
    })
  }
  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-3 border-t bg-background p-4">
      <Textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Write a message..."
        rows={1}
        className="max-h-32 min-h-11 resize-none"
        disabled={isPending}
        onKeyDown={(event) => {
          if (
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.nativeEvent.isComposing
          ) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }
        }}
      />

      <Button
        type="submit"
        size="icon"
        disabled={!content.trim() || isPending}
        aria-label="Send message"
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}

export default MessageComposer;
