
import React from 'react';
import { IncomingConnectionRequest, OutgoingConnectionRequest } from '../../types/connection.types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatRequestDate, getInitials } from './ConnectionRequests';


interface IncomingRequestCardProps {
  request: IncomingConnectionRequest;
  onAccept: () => void;
  onReject: () => void;
  isAccepting: boolean;
  isRejecting: boolean;
}

export const IncomingRequestCard: React.FC<IncomingRequestCardProps> = (props) => {
  const {
    request,
    onAccept,
    onReject,
    isAccepting,
    isRejecting,
  } = props;

  const { user } = request;
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar className="h-12 w-12 rounded-full object-cover">
          {user.profilePicture && (<AvatarImage
            src={`${user.profilePicture}`}
            alt={user.firstName}
            className="grayscale"
          />)}
          <AvatarFallback>{getInitials(user.firstName, user.lastName)}</AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h3 className="truncate font-semibold text-gray-900">
            {user.firstName} {user.lastName}
          </h3>

          {user.headline && (
            <p className="mt-0.5 line-clamp-2 text-sm text-gray-600">
              {user.headline}
            </p>
          )}

          <p className="mt-1 text-xs text-gray-400">
            Requested {formatRequestDate(request.createdAt)}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={onAccept}
          disabled={isAccepting || isRejecting}
          className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAccepting ? "Accepting..." : "Accept"}
        </button>

        <button
          type="button"
          onClick={onReject}
          disabled={isAccepting || isRejecting}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRejecting ? "Declining..." : "Decline"}
        </button>
      </div>
    </article>
  );
}

interface OutgoingRequestCardProps {
  request: OutgoingConnectionRequest;
  onCancel: () => void;
  isCancelling: boolean;
}

export const OutgoingRequestCard: React.FC<OutgoingRequestCardProps> = (props) => {

  const {
    request,
    onCancel,
    isCancelling, } = props;

  const { user } = request;
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar className="h-12 w-12 rounded-full object-cover">
          {user.profilePicture && (<AvatarImage
            src={`${user.profilePicture}`}
            alt={user.firstName}
            className="grayscale"
          />)}
          <AvatarFallback>{getInitials(user.firstName, user.lastName)}</AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h3 className="truncate font-semibold text-gray-900">
            {user.firstName} {user.lastName}
          </h3>

          {user.headline && (
            <p className="mt-0.5 line-clamp-2 text-sm text-gray-600">
              {user.headline}
            </p>
          )}

          <p className="mt-1 text-xs text-gray-400">
            Sent {formatRequestDate(request.createdAt)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onCancel}
        disabled={isCancelling}
        className="shrink-0 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isCancelling ? "Cancelling..." : "Cancel request"}
      </button>
    </article>
  );

}
// export default IncomingRequestCard;
