"use client";
import { useEffect } from "react";
import { useAuth } from "@/hooks/queries/useAuth";
import { socket } from "../lib/socket";


export const useSocketConnection = () => {
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading || !isAuthenticated || !user?._id) {
      return
    }

    if (!socket.connected) {
      socket.connect()
    }

    return () => {
      socket.disconnect();
    }
  }, [user?._id, isAuthenticated, isLoading]);

  return socket;
}