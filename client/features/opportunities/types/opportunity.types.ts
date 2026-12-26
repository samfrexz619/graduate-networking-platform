export type OpportunityType =
  | "graduate_job"
  | "internship"
  | "graduate_scheme"
  | "placement"
  | "apprenticeship"
  | "full_time"
  | "part_time";

export type OpportunityStatus =
  | "draft"
  | "published"
  | "closed";

export type WorkMode =
  | "onsite"
  | "remote"
  | "hybrid";

export interface OpportunitySalary {
  minimum?: number;
  maximum?: number;
  currency: string;
}

export interface Opportunity {
  _id: string;
  title: string;
  companyName: string;
  description: string;
  type: OpportunityType;
  industry: string;
  location: string;
  workMode: WorkMode;
  requiredSkills: string[];
  preferredSkills: string[];
  experienceLevel: string;
  salary?: OpportunitySalary;
  applicationUrl: string;
  applicationDeadline?: string;
  status: OpportunityStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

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
  salary?: OpportunitySalary;
  applicationUrl: string;
  applicationDeadline?: string;
  status?: OpportunityStatus;
}

export type UpdateOpportunityInput =
  Partial<CreateOpportunityInput>;


export interface OpportunityPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OpportunityListResponse {
  success: boolean;
  data: Opportunity[];
  pagination: OpportunityPagination;
}

export interface SingleOpportunityResponse {
  success: boolean;
  data: Opportunity;
}

export interface OpportunityFilters {
  search?: string;
  type?: OpportunityType;
  industry?: string;
  location?: string;
  workMode?: WorkMode;
  page?: number;
  limit?: number;
}

export type SeniorityCompatibility =
  | "aligned"
  | "possible_mismatch"
  | "unknown";

export type RecommendationSuitability =
  | "strong_match"
  | "potential_match"
  | "relevant_seniority_mismatch"
  | "limited_match";

export interface OpportunitySkillBreakdown {
  score: number;
  matchedRequired: string[];
  missingRequired: string[];
  matchedPreferred: string[];
  missingPreferred: string[];
}

export interface OpportunityMatchBreakdown {
  skills: OpportunitySkillBreakdown;
  careerGoals: number;
  interests: number;
  industry: number;
  location: number;
  totalWeight: number;
}

export interface OpportunityRecommendation {
  opportunity: Opportunity;
  matchScore: number;
  matchReasons: string[];
  matchBreakdown: OpportunityMatchBreakdown;
  seniorityCompatibility: SeniorityCompatibility;
  recommendationSuitability: RecommendationSuitability;
  matchedTargetRoles: string[];
  matchedInterestCategories: string[];
}

export interface OpportunityRecommendationsResponse {
  success: boolean;
  data: OpportunityRecommendation[];
  total: number;
  message?: string;
}