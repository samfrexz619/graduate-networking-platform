import { useMutation, useQueryClient } from "@tanstack/react-query";

import { generateCareerRecommendations } from "../api/career.api";
import { careerKeys } from "./career.keys";

export const useGenerateCareerRecommendations = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: generateCareerRecommendations,

    onSuccess: (response) => {
      queryClient.setQueryData(
        careerKeys.recommendations(),
        response
      )
    }
  });
}