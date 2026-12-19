
import type {
  OpportunityType,
  OpportunityStatus,
  WorkMode,
} from "../models/Opportunity.js";

export interface CreateOpportunityInput {
  title: string;
  companyName: string;
  description: string;
  type: OpportunityType;
  industry: string;
  location: string;
  workMode: WorkMode;
  requiredSkills?: string[];
  preferredSkills?: string[];
  experienceLevel: string;
  salary?: {
    minimum?: number;
    maximum?: number;
    currency?: string;
  };
  applicationUrl: string;
  applicationDeadline?: Date;
  status?: OpportunityStatus;
}

export type UpdateOpportunityInput =
  Partial<CreateOpportunityInput>;

export interface OpportunityFilters {
  search?: string;
  type?: OpportunityType;
  industry?: string;
  location?: string;
  workMode?: WorkMode;
  page?: number;
  limit?: number;
}

export interface OpportunityListResult {
  opportunities: unknown[];
  pagination: {
    currentPage: number;
    limit: number;
    totalOpportunities: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
