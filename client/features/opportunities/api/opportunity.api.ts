import { apiRequest } from "@/lib/api";

import type {
  CreateOpportunityInput,
  UpdateOpportunityInput,
  OpportunityListResponse,
  SingleOpportunityResponse,
  OpportunityFilters,
  OpportunityRecommendationsResponse,
} from "../types/opportunity.types";

export async function getMyOpportunities(): Promise<OpportunityListResponse> {
  return apiRequest<OpportunityListResponse>("/opportunities/mine", {
    method: "GET",
  });
}

export async function createOpportunity(
  payload: CreateOpportunityInput
): Promise<SingleOpportunityResponse> {
  return apiRequest<SingleOpportunityResponse>("/opportunities", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateOpportunity(
  opportunityId: string,
  payload: UpdateOpportunityInput
): Promise<SingleOpportunityResponse> {
  return apiRequest<SingleOpportunityResponse>(`/opportunities/${opportunityId}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export async function deleteOpportunity(opportunityId: string): Promise<{ success: boolean; message: string }> {
  return apiRequest(`/opportunities/${opportunityId}`, {
    method: "DELETE"
  });
}

export async function getPublishedOpportunities(
  filters: OpportunityFilters = {}
): Promise<OpportunityListResponse> {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    };
  });

  const query = params.toString();

  return apiRequest<OpportunityListResponse>(
    `/opportunities/${query ? `?${query}` : ""}`,
    {
      method: "GET"
    }
  )
}

export async function getOpportunityById(id: string): Promise<SingleOpportunityResponse> {
  return apiRequest<SingleOpportunityResponse>(`/opportunities/${id}`)
}

export async function getOpportunityRecommendations(
  limit = 10
): Promise<OpportunityRecommendationsResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
  });

  return apiRequest<OpportunityRecommendationsResponse>(
    `/opportunities/recommendations?${params.toString()}`,
    {
      method: "GET",
    }
  );
}