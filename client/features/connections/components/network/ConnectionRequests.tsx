"use client";
import React from 'react';
import { usePendingConnections } from "../../hooks/useConnections";
import {
  useAcceptConnectionRequest,
  useRejectConnectionRequest,
  useCancelConnectionRequest,
} from "../../hooks/useConnections";

import type {
  IncomingConnectionRequest,
  OutgoingConnectionRequest,
} from "../../types/connection.types";
import { IncomingRequestCard, OutgoingRequestCard } from './RequestCard';

export function getInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function formatRequestDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}


const ConnectionRequests = () => {
  const { data, isLoading, isError, error } = usePendingConnections();

  const acceptMutation = useAcceptConnectionRequest();
  const rejectMutation = useRejectConnectionRequest();
  const cancelMutation = useCancelConnectionRequest();

  const incoming = data?.data.incoming ?? [];
  const outgoing = data?.data.outgoing ?? [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-24 animate-pulse rounded-xl bg-gray-100" />
        <div className="h-24 animate-pulse rounded-xl bg-gray-100" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <p className="font-medium text-red-700">
          We couldn't load your connection requests.
        </p>
        <p className="mt-1 text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : "Please try again later."}
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-8'>
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Received requests
          </h2>
          <p className="text-sm text-gray-500">
            People who would like to connect with you.
          </p>
        </div>

        {incoming.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
            <p className="font-medium text-gray-700">
              No pending requests
            </p>
            <p className="mt-1 text-sm text-gray-500">
              New connection requests will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {incoming.map((request) => (
              <IncomingRequestCard
                key={request.connectionId}
                request={request}
                onAccept={() =>
                  acceptMutation.mutate(request.connectionId)
                }
                onReject={() =>
                  rejectMutation.mutate(request.connectionId)
                }
                isAccepting={
                  acceptMutation.isPending &&
                  acceptMutation.variables === request.connectionId
                }
                isRejecting={
                  rejectMutation.isPending &&
                  rejectMutation.variables === request.connectionId
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* outgoing sect */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Sent requests
          </h2>
          <p className="text-sm text-gray-500">
            Requests you have sent that are awaiting a response.
          </p>
        </div>

        {outgoing.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
            <p className="font-medium text-gray-700">
              No sent requests
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Connection requests you send will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {outgoing.map((request) => (
              <OutgoingRequestCard
                key={request.connectionId}
                request={request}
                onCancel={() =>
                  cancelMutation.mutate(request.connectionId)
                }
                isCancelling={
                  cancelMutation.isPending &&
                  cancelMutation.variables === request.connectionId
                }
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ConnectionRequests;
