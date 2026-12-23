
import React from 'react';
import type { DiscoverPerson } from "../../types/connection.types";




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

      <div className="flex items-center justify-between border-t pt-4">
        <span className="text-xs text-muted-foreground">
          {connectionLabels[person.connectionStatus]}
        </span>

        <span className="text-xs font-medium text-primary">
          {person.connectionStatus === "connected"
            ? "Your connection"
            : person.connectionStatus === "outgoing_pending"
              ? "Awaiting response"
              : person.connectionStatus === "incoming_pending"
                ? "Respond to request"
                : "Discover profile"}
        </span>
      </div>
    </article>
  );
}

export default PersonCard;
