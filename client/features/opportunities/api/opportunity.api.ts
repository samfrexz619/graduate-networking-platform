import { apiRequest } from "@/lib/api";

import type {
  CreateOpportunityInput,
  UpdateOpportunityInput,
  OpportunityListResponse,
  SingleOpportunityResponse,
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