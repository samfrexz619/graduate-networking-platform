export type CareerSuitability =
  | "strong"
  | "moderate"
  | "developing";

export interface CareerGoalRecommendation {
  targetRole: string;
  suitability: CareerSuitability;
  assessment: string;
  matchingSkills: string[];
  skillsToDevelop: string[];
  suggestedOpportunityTypes: string[];
  recommendedNextSteps: string[];
}

export interface CareerRecommendations {
  careerSummary: string;
  goalRecommendations: CareerGoalRecommendation[];
  overallRecommendations: string[];
}

export interface CareerRecommendationResponse {
  recommendations: CareerRecommendations;
  cached: boolean;
  generatedAt: string;
}

export interface CareerRecommendationApiResponse {
  success: boolean;
  data: CareerRecommendationResponse;
  message?: string;
}