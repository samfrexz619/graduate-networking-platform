"use client";
import React, { useState, useMemo } from 'react';
import { useConnections } from "../../hooks/useConnections";


const MyConnections = () => {
  const [search, setSearch] = useState("");

  const {
    data,
    isPending,
    isError,
    error,
  } = useConnections();

  const connections = data?.data ?? [];

  const filteredConnections = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return connections;

    return connections.filter(({ user }) => {
      const fullName =
        `${user.firstName} ${user.lastName}`.toLowerCase();

      return (
        fullName.includes(query) ||
        user.headline?.toLowerCase().includes(query)
      );
    });
  }, [connections, search]);

  if (isPending) {
    return (
      <div className="py-12 text-center text-sm text-muted-foreground">
        Loading your connections...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border p-6 text-center">
        <p className="text-sm text-destructive">
          {error.message || "Unable to load your connections."}
        </p>
      </div>
    );
  }

  return (
    <section className='space-y-5'>
      <div>
        <h2 className="text-lg font-semibold">
          My connections
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          You have {connections.length} accepted{" "}
          {connections.length === 1 ? "connection" : "connections"}.
        </p>
      </div>

      <div>
        <label
          htmlFor="connection-search"
          className="mb-2 block text-sm font-medium"
        >
          Find a connection
        </label>

        <input
          id="connection-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or professional headline..."
          className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {connections.length === 0 ? (
        <div className="rounded-xl border p-10 text-center">
          <h3 className="font-semibold">
            Your network is just getting started
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Discover students, graduates and mentors to build
            your professional network.
          </p>
        </div>
      ) : filteredConnections.length === 0 ? (
        <div className="rounded-xl border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No connections match your search.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredConnections.map(({ connectionId, user, connectedAt }) => {
            const fullName = `${user.firstName} ${user.lastName}`;

            return (
              <article
                key={connectionId}
                className="rounded-xl border bg-card p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-semibold">
                    {user.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt={fullName}
                        className="size-full object-cover"
                      />
                    ) : (
                      `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">
                      {fullName}
                    </h3>

                    {user.headline && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {user.headline}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 border-t pt-4">
                  <p className="text-xs text-muted-foreground">
                    Connected{" "}
                    {new Date(connectedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default MyConnections;
