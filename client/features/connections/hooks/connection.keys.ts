import type { DiscoverPeopleFilters } from "../types/connection.types";


export const connectionKeys = {
  all: ["connections"] as const,

  lists: () => [...connectionKeys.all, "list"] as const,

  myConnections: () => [...connectionKeys.lists(), "mine"] as const,

  pending: () => [...connectionKeys.all, "pending"] as const,

  discover: (filters: DiscoverPeopleFilters) =>
    [...connectionKeys.all, "discover", filters] as const,

  recommendations: (limit: number) =>
    [...connectionKeys.all, "recommendations", limit] as const,
}