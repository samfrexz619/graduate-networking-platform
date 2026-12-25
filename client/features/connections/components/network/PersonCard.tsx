
"use client";

import React from "react";
import Link from "next/link";
import type { DiscoverPerson } from "../../types/connection.types";
import { useSendConnectionRequest } from "../../hooks/useConnections";

interface PersonCardProps {
  person: DiscoverPerson;
}

const connectionLabels = {
  none: "Not connected",
  outgoing_pending: "Request sent",
  incoming_pending: "Request received",
  connected: "Connected",
} as const;

const PersonCard: React.FC<PersonCardProps> = ({ person }) => {
  const fullName = `${person.firstName} ${person.lastName}`;

  const sendRequest = useSendConnectionRequest();

  const isSending =
    sendRequest.isPending &&
    sendRequest.variables === person.userId;

  const handleSendRequest = () => {
    sendRequest.mutate(person.userId);
  };

  return (
    <article className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div className="flex items-start gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-lg font-semibold">
          {person.profilePicture ? (
            <img
              src={person.profilePicture}
              alt={fullName}
              className="size-full object-cover"
            />
          ) : (
            `${person.firstName[0]}${person.lastName[0]}`.toUpperCase()
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold">{fullName}</h2>

          <p className="text-sm capitalize text-muted-foreground">
            {person.role}
          </p>

          {person.headline && (
            <p className="mt-1 text-sm text-muted-foreground">
              {person.headline}
            </p>
          )}

          {person.location && (
            <p className="mt-2 text-xs text-muted-foreground">
              {person.location}
            </p>
          )}
        </div>
      </div>

      {person.skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {person.skills.slice(0, 5).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-muted px-2.5 py-1 text-xs"
            >
              {skill}
            </span>
          ))}

          {person.skills.length > 5 && (
            <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
              +{person.skills.length - 5} more
            </span>
          )}
        </div>
      )}

      {person.matchScore !== undefined && (
        <div className="space-y-2 rounded-lg bg-muted/50 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium">
              Match relevance
            </span>
            <span className="text-sm font-semibold text-primary">
              {person.matchScore}%
            </span>
          </div>

          {person.matchReasons && person.matchReasons.length > 0 && (
            <ul className="space-y-1">
              {person.matchReasons.map((reason) => (
                <li
                  key={reason}
                  className="text-xs text-muted-foreground"
                >
                  • {reason}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {sendRequest.isError &&
        sendRequest.variables === person.userId && (
          <p className="text-sm text-destructive" role="alert">
            {sendRequest.error instanceof Error
              ? sendRequest.error.message
              : "Unable to send connection request. Please try again."}
          </p>
        )}

      {/* <div className="flex items-center justify-between gap-3 border-t pt-4">
        <span className="text-xs text-muted-foreground">
          {connectionLabels[person.connectionStatus]}
        </span>

        {person.connectionStatus === "none" && (
          <button
            type="button"
            onClick={handleSendRequest}
            disabled={isSending}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSending ? "Sending..." : "Connect"}
          </button>
        )}

        {person.connectionStatus === "outgoing_pending" && (
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-lg border px-4 py-2 text-xs font-medium text-muted-foreground"
          >
            Request sent
          </button>
        )}

        {person.connectionStatus === "incoming_pending" && (
          <span className="text-xs font-medium text-primary">
            Review in Requests
          </span>
        )}

        {person.connectionStatus === "connected" && (
          <span className="text-xs font-medium text-green-600">
            Connected
          </span>
        )}
      </div> */}

      <div className="flex items-center justify-between gap-3 border-t pt-4">
        <span className="text-xs text-muted-foreground">
          {connectionLabels[person.connectionStatus]}
        </span>

        <Link
          href={`/network/${person.userId}`}
          className="text-xs font-medium text-primary hover:underline"
        >
          View profile
        </Link>
      </div>
    </article>
  );
};

export default PersonCard;
