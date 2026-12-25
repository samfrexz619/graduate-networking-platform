"use client";

import { useQuery } from "@tanstack/react-query";
import { getPublicProfile } from "../../api/profile.api";

export const publicProfileKeys = {
  all: ["publicProfile"] as const,
  detail: (userId: string) =>
    [...publicProfileKeys.all, userId] as const,
};

export function usePublicProfile(userId: string) {
  return useQuery({
    queryKey: publicProfileKeys.detail(userId),
    queryFn: () => getPublicProfile(userId),
    enabled: Boolean(userId),
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (
        error instanceof Error &&
        "status" in error &&
        (error.status === 401 ||
          error.status === 403 ||
          error.status === 404)
      ) {
        return false;
      }

      return failureCount < 2;
    },
  });
}