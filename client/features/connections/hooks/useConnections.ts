import { useQuery } from "@tanstack/react-query";
import { getConnections } from "../api/connection.api";


export const connectionKeys = {
  all: ["connections"] as const,
};

export function useConnections() {
  return useQuery({
    queryKey: connectionKeys.all,
    queryFn: getConnections,
    staleTime: 1000 * 60 * 5
  });
}