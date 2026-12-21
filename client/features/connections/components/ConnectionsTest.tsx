"use client";

import { useConnections } from "@/features/connections/hooks/useConnections";

export default function ConnectionsTest() {
  const { data, isLoading, isError, error } = useConnections();

  if (isLoading) return <p>Loading connections...</p>;

  if (isError) return <p>{error.message}</p>;

  return (
    <div>
      <h2>My Connections ({data?.data.length ?? 0})</h2>

      {data?.data.map((connection) => (
        <p key={connection.connectionId}>
          {connection.user.firstName} {connection.user.lastName}
        </p>
      ))}
    </div>
  );
}