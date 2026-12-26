
export interface CareerContext {
  firstName: string;
  role: string;
  headline: string | null;
  bio: string | null;
  location: string | null;

  skills: string[];
  interests: string[];

  education: {
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startYear: number;
    endYear?: number;
  }[];

  experience: {
    company: string;
    title: string;
    description?: string;
    skills: string[];
  }[];

  careerGoals: {
    targetRole: string;
    description?: string;
    preferredLocations: string[];
    preferredIndustries: string[];
  }[];
}

export type SkillGapPriority = "high" | "medium" | "low";

export interface SkillGap {
  skill: string;
  priority: SkillGapPriority;
  reason: string;
  profileEvidence: string;
  developmentAction: string;
}

export interface CareerGoalRecommendation {
  targetRole: string;
  suitability: "strong" | "moderate" | "developing";
  assessment: string;
  matchingSkills: string[];
  skillsToDevelop: string[];
  skillGapAnalysis: SkillGap[];
  suggestedOpportunityTypes: string[];
  recommendedNextSteps: string[];
}

export interface CareerRecommendations {
  careerSummary: string;
  goalRecommendations: CareerGoalRecommendation[];
  overallRecommendations: string[];
}

export interface AIProvider {
  generateCareerRecommendations(
    context: CareerContext
  ): Promise<CareerRecommendations>;
}

export interface CareerRecommendationResponse {
  recommendations: CareerRecommendations;
  cached: boolean;
  generatedAt: Date;
}


// export interface CareerContext {
//   firstName: string;
//   role: string;
//   headline: string | null;
//   bio: string | null;
//   location: string | null;

//   skills: string[];
//   interests: string[];

//   education: {
//     institution: string;
//     degree: string;
//     fieldOfStudy: string;
//     startYear: number;
//     endYear?: number;
//   }[];

//   experience: {
//     company: string;
//     title: string;
//     description?: string;
//     skills: string[];
//   }[];

//   careerGoals: {
//     targetRole: string;
//     description?: string;
//     preferredLocations: string[];
//     preferredIndustries: string[];
//   }[];
// }


// export interface CareerGoalRecommendation {
//   targetRole: string;
//   suitability: "strong" | "moderate" | "developing";
//   assessment: string;
//   matchingSkills: string[];
//   skillsToDevelop: string[];
//   suggestedOpportunityTypes: string[];
//   recommendedNextSteps: string[];
// }

// export interface CareerRecommendations {
//   careerSummary: string;
//   goalRecommendations: CareerGoalRecommendation[];
//   overallRecommendations: string[];
// }

// export interface AIProvider {
//   generateCareerRecommendations(
//     context: CareerContext
//   ): Promise<CareerRecommendations>;
// }

// export interface CareerRecommendationResponse {
//   recommendations: CareerRecommendations;
//   cached: boolean;
//   generatedAt: Date;
// }
