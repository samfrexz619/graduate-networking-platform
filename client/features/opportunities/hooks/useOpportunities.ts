"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createOpportunity, deleteOpportunity, getMyOpportunities, getOpportunityById, getOpportunityRecommendations, getPublishedOpportunities, updateOpportunity } from "../api/opportunity.api";
import { opportunityKeys } from "./opportunity.keys";
import { OpportunityFilters, OpportunityListResponse } from "../types/opportunity.types";

export function useMyOpportunities(enabled = true) {
  return useQuery({
    queryKey: opportunityKeys.myOpportunities(),
    queryFn: getMyOpportunities,
    staleTime: 5 * 60 * 1000,
    enabled,
  });
}

export function useCreateOpportunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOpportunity,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: opportunityKeys.myOpportunities(),
      });
    },
  });
}

export function useUpdateOpportunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      opportunityId,
      payload
    }: {
      opportunityId: string;
      payload: Parameters<typeof updateOpportunity>[1];
    }) => updateOpportunity(opportunityId, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: opportunityKeys.myOpportunities(),
      });

      queryClient.invalidateQueries({
        queryKey: opportunityKeys.detail(variables.opportunityId)
      })
    }
  })
}

export function useDeleteOpportunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteOpportunity,

    onSuccess: (_, opportunityId) => {
      queryClient.invalidateQueries({
        queryKey: opportunityKeys.myOpportunities(),
      });

      queryClient.removeQueries({
        queryKey: opportunityKeys.detail(opportunityId),
      });
    }
  })
};

export function usePublishedOpportunities(
  filters: OpportunityFilters = {}
) {
  return useQuery<OpportunityListResponse, Error>({
    queryKey: opportunityKeys.published(filters),
    queryFn: () => getPublishedOpportunities(filters),
    staleTime: 5 * 60 * 1000,
  });
};

export function useOpportunity(id: string) {
  return useQuery({
    queryKey: opportunityKeys.detail(id),
    queryFn: () => getOpportunityById(id),
    enabled: Boolean(id),
    retry: (failureCount, error) => {
      if (
        error instanceof Error &&
        "status" in error &&
        (error.status === 401 || error.status === 404)
      ) {
        return false;
      }
      return failureCount < 2;
    }
  })
}

export function useOpportunityRecommendations(limit = 10) {
  return useQuery({
    queryKey: opportunityKeys.recommendations(limit),
    queryFn: () => getOpportunityRecommendations(limit),
    staleTime: 5 * 60 * 1000
  })
}
