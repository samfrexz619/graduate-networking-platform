import { OpportunityFilters } from "../types/opportunity.types";

export const opportunityKeys = {
  all: ["opportunities"] as const,

  lists: () => [...opportunityKeys.all, "list"] as const,

  myOpportunities: () => [...opportunityKeys.lists(), "mine"] as const,

  published: (filters: OpportunityFilters) =>
    [...opportunityKeys.lists(), "published", filters] as const,

  recommendations: (limit: number) =>
    [...opportunityKeys.lists(), "recommendations", limit] as const,

  details: () => [...opportunityKeys.all, "detail"] as const,

  detail: (id: string) => [...opportunityKeys.details(), id] as const,
};