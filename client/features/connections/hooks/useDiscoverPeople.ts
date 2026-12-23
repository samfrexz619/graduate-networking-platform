import { useQuery } from "@tanstack/react-query";
import { discoverPeople } from "../api/connection.api";
import type { DiscoverPeopleFilters } from "../types/connection.types";
import { connectionKeys } from "./connection.keys";

export function useDiscoverPeople(filters: DiscoverPeopleFilters) {
  return useQuery({
    queryKey: connectionKeys.discover(filters),
    queryFn: () => discoverPeople(filters),
    staleTime: 1000 * 60 * 2,
  })
}