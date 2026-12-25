
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

// import { useSendConnectionRequest } from "../hooks/useConnections";
import { useCreateConversation } from "@/features/messages/hooks/useConversations";
import { useSendConnectionRequest } from "../../hooks/useConnections";

type ConnectionStatus =
  | "none"
  | "outgoing_pending"
  | "incoming_pending"
  | "connected";

interface PublicProfileActionsProps {
  userId: string;
  connectionStatus: ConnectionStatus;
}

const buttonStyles =
  "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const PublicProfileActions = ({
  userId,
  connectionStatus,
}: PublicProfileActionsProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const sendRequest = useSendConnectionRequest();
  const createConversation = useCreateConversation();

  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    setError(null);

    try {
      await sendRequest.mutateAsync(userId);

      await queryClient.invalidateQueries({
        queryKey: ["publicProfile", userId],
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send connection request."
      );
    }
  };

  const handleMessage = async () => {
    setError(null);

    try {
      const response = await createConversation.mutateAsync(userId);

      const conversationId = response.data._id;

      router.push(
        `/messages?conversationId=${encodeURIComponent(
          conversationId
        )}`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to open conversation."
      );
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      {connectionStatus === "none" && (
        <button
          type="button"
          onClick={handleConnect}
          disabled={sendRequest.isPending}
          className={`${buttonStyles} bg-primary text-white hover:bg-primary/90`}
        >
          {sendRequest.isPending ? "Sending..." : "Connect"}
        </button>
      )}

      {connectionStatus === "outgoing_pending" && (
        <button
          type="button"
          disabled
          className={`${buttonStyles} cursor-pointer border border-border bg-muted text-muted-foreground`}
        >
          Request sent
        </button>
      )}

      {connectionStatus === "incoming_pending" && (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">
            This person has sent you a connection request.
          </p>

          <Link
            href="/network"
            className="text-sm font-medium text-primary hover:underline"
          >
            Review in Network
          </Link>
        </div>
      )}

      {connectionStatus === "connected" && (
        <button
          type="button"
          onClick={handleMessage}
          disabled={createConversation.isPending}
          className={`${buttonStyles} bg-primary text-white hover:bg-primary/90 cursor-pointer`}
        >
          {createConversation.isPending ? "Opening chat..." : "Message"}
        </button>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};

export default PublicProfileActions;
