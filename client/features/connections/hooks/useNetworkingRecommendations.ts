import { useQuery } from "@tanstack/react-query";
import { getNetworkingRecommendations } from "../api/connection.api";
import { connectionKeys } from "./connection.keys";

export function useNetworkingRecommendations(limit = 12) {
  return useQuery({
    queryKey: connectionKeys.recommendations(limit),
    queryFn: () => getNetworkingRecommendations(limit),
    staleTime: 1000 * 60 * 5,
  });
}