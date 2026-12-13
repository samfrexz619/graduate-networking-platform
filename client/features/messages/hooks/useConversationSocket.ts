"use client";

import { useEffect } from "react";
import { socket } from "../lib/socket";


export const useConversationSocket = (
  conversationId: string | null
) => {

  useEffect(() => {
    if (!conversationId) {
      return
    }

    const joinConversation = () => {
      socket.emit("join_conversation", conversationId);
    };

    if (socket.connected) {
      joinConversation();
    }

    socket.on("connect", joinConversation);

    return () => {
      socket.off("connect", joinConversation);

      if (socket.connected) {
        socket.emit("leave_conversation", conversationId);
      }
    }
  }, [conversationId])

}