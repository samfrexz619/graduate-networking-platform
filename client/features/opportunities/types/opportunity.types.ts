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

export interface OpportunityListResponse {
  success: boolean;
  data: Opportunity[];
}

export interface SingleOpportunityResponse {
  success: boolean;
  data: Opportunity;
}

// export type OpportunityType =
//   | "graduate_job"
//   | "internship"
//   | "graduate_scheme"
//   | "placement"
//   | "apprenticeship"
//   | "full_time"
//   | "part_time";

// export type OpportunityStatus =
//   | "draft"
//   | "published"
//   | "closed";

// export type WorkMode =
//   | "onsite"
//   | "remote"
//   | "hybrid";

// export interface OpportunitySalary {
//   minimum?: number;
//   maximum?: number;
//   currency: string;
// }

// export interface Opportunity {
//   _id: string;
//   title: string;
//   companyName: string;
//   description: string;
//   type: OpportunityType;
//   industry: string;
//   location: string;
//   workMode: WorkMode;
//   requiredSkills: string[];
//   preferredSkills: string[];
//   experienceLevel: string;
//   salary?: OpportunitySalary;
//   applicationUrl: string;
//   applicationDeadline?: string;
//   status: OpportunityStatus;
//   createdBy: string;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface OpportunityFilters {
//   search?: string;
//   type?: OpportunityType;
//   industry?: string;
//   location?: string;
//   workMode?: WorkMode;
//   page?: number;
//   limit?: number;
// }

// export interface OpportunityPagination {
//   currentPage: number;
//   totalPages: number;
//   totalOpportunities: number;
//   limit: number;
// }

// export interface OpportunityListResponse {
//   success: boolean;
//   message: string;
//   data: {
//     opportunities: Opportunity[];
//     pagination: OpportunityPagination;
//   };
// }

// export interface OpportunityDetailsResponse {
//   success: boolean;
//   message: string;
//   data: Opportunity;
// }
