import { useQuery } from "@tanstack/react-query";

import { getCareerRecommendations } from "../api/career.api";
import { careerKeys } from "./career.keys";
import { ApiError } from "@/features/auth/utils/ApiError";
// import { ApiError } from "@/lib/api";


export const useCareerRecommendations = () => {
  return useQuery({
    queryKey: careerKeys.recommendations(),
    queryFn: getCareerRecommendations,

    // Don't repeatedly request recommendations that haven't changed.
    staleTime: 5 * 60 * 1000,

    // A 404 means the user hasn't generated recommendations yet.
    retry: (failureCount, error) => {
      if (error instanceof ApiError && error.status === 404) {
        return false
      }

      if (error instanceof ApiError && error.status === 401) {
        return false;
      }

      return failureCount < 1;
    }
  })
}