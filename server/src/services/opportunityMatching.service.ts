

import type { Types } from "mongoose";
import { Opportunity, type IOpportunity } from "../models/Opportunity.js";
import { Profile } from "../models/Profile.js";

import {
  normaliseSkill,
  normaliseIndustry,
  normaliseLocation,
  getRoleFamilies,
  getSeniorityCompatibility,
  getMatchedInterestCategories,
} from "../utils/opportunityMatching.utils.js";

type LeanOpportunity = IOpportunity & {
  _id: Types.ObjectId;
  __v: number;
};

const MATCH_WEIGHTS = {
  skills: 40,
  careerGoals: 35,
  industry: 15,
  location: 10,
} as const;

type MatchDimension = {
  score: number;
  weight: number;
  reason: string;
};

type SkillBreakdown = {
  score: number;
  matchedRequired: string[];
  missingRequired: string[];
  matchedPreferred: string[];
  missingPreferred: string[];
};

type SeniorityCompatibility =
  | "aligned"
  | "possible_mismatch"
  | "unknown";

type RecommendationSuitability =
  | "strong_match"
  | "potential_match"
  | "relevant_seniority_mismatch"
  | "limited_match";

type OpportunityMatch = {
  opportunity: LeanOpportunity;
  matchScore: number;
  matchReasons: string[];
  matchBreakdown: {
    skills: SkillBreakdown | null;
    careerGoals: number | null;
    interests: number | null;
    industry: number | null;
    location: number | null;
    totalWeight: number;
  };
  matchedTargetRoles: string[];
  matchedInterestCategories: string[];
  seniorityCompatibility: SeniorityCompatibility;
  recommendationSuitability: RecommendationSuitability;
};

const uniqueSkills = (values: string[]): string[] =>
  [...new Set(values.map(normaliseSkill).filter(Boolean))];

const calculateProfessionalExperience = (
  experience: {
    startDate?: Date | string;
    endDate?: Date | string;
    currentlyWorking?: boolean;
  }[]
): number | null => {
  const intervals = experience
    .map(item => {
      if (!item.startDate) return null;

      const start = new Date(item.startDate).getTime();

      const end =
        item.currentlyWorking || !item.endDate
          ? Date.now()
          : new Date(item.endDate).getTime();

      if (
        Number.isNaN(start) ||
        Number.isNaN(end) ||
        end <= start
      ) {
        return null;
      }

      return { start, end };
    })
    .filter(
      (interval): interval is { start: number; end: number } =>
        interval !== null
    )
    .sort((a, b) => a.start - b.start);

  if (intervals.length === 0) return null;

  // Merge overlapping employment periods to avoid double-counting.
  const merged: { start: number; end: number }[] = [];

  for (const interval of intervals) {
    const previous = merged[merged.length - 1];

    if (previous && interval.start <= previous.end) {
      previous.end = Math.max(previous.end, interval.end);
    } else {
      merged.push({ ...interval });
    }
  }

  const totalMilliseconds = merged.reduce(
    (total, interval) => total + interval.end - interval.start,
    0
  );

  return totalMilliseconds / (1000 * 60 * 60 * 24 * 365.25);
};

const calculateSkillsMatch = (
  profileSkills: string[],
  requiredSkills: string[],
  preferredSkills: string[]
): SkillBreakdown | null => {
  const userSkills = new Set(uniqueSkills(profileSkills));
  const required = uniqueSkills(requiredSkills);
  const preferred = uniqueSkills(preferredSkills);

  if (required.length === 0 && preferred.length === 0) {
    return null;
  }

  const matchedRequired = required.filter(skill =>
    userSkills.has(skill)
  );

  const missingRequired = required.filter(
    skill => !userSkills.has(skill)
  );

  const matchedPreferred = preferred.filter(skill =>
    userSkills.has(skill)
  );

  const missingPreferred = preferred.filter(
    skill => !userSkills.has(skill)
  );

  const requiredScore =
    required.length > 0
      ? matchedRequired.length / required.length
      : null;

  const preferredScore =
    preferred.length > 0
      ? matchedPreferred.length / preferred.length
      : null;

  const score =
    requiredScore !== null && preferredScore !== null
      ? (requiredScore * 0.75 + preferredScore * 0.25) * 100
      : (requiredScore ?? preferredScore ?? 0) * 100;

  return {
    score,
    matchedRequired,
    missingRequired,
    matchedPreferred,
    missingPreferred,
  };
};

const calculateCareerGoalMatch = (
  targetRoles: string[],
  opportunityTitle: string
): {
  dimension: MatchDimension;
  matchedTargetRoles: string[];
} | null => {
  if (targetRoles.length === 0 || !opportunityTitle.trim()) {
    return null;
  }

  const opportunityFamilies = getRoleFamilies(opportunityTitle);

  const getRoleScore = (targetRole: string): number => {
    const goalFamilies = getRoleFamilies(targetRole);

    if (
      goalFamilies.length === 0 ||
      opportunityFamilies.length === 0
    ) {
      return 0;
    }

    if (
      goalFamilies.some(family =>
        opportunityFamilies.includes(family)
      )
    ) {
      return 100;
    }

    const hasPartialOverlap =
      (goalFamilies.includes("fullstack") &&
        opportunityFamilies.some(family =>
          ["frontend", "backend"].includes(family)
        )) ||
      (opportunityFamilies.includes("fullstack") &&
        goalFamilies.some(family =>
          ["frontend", "backend"].includes(family)
        )) ||
      (goalFamilies.includes("software") &&
        opportunityFamilies.some(family =>
          ["frontend", "backend", "fullstack"].includes(family)
        )) ||
      (opportunityFamilies.includes("software") &&
        goalFamilies.some(family =>
          ["frontend", "backend", "fullstack"].includes(family)
        ));

    return hasPartialOverlap ? 60 : 0;
  };

  const scoredRoles = targetRoles.map(targetRole => ({
    targetRole,
    score: getRoleScore(targetRole),
  }));

  const score = Math.max(...scoredRoles.map(item => item.score));

  const matchedTargetRoles = scoredRoles
    .filter(item => item.score > 0)
    .map(item => item.targetRole);

  return {
    dimension: {
      score,
      weight: 0.7,
      reason:
        score === 100
          ? "The opportunity aligns with one of your target role families."
          : score > 0
            ? "The opportunity is related to one of your target role families."
            : "The opportunity does not align with your stated target role families.",
    },
    matchedTargetRoles,
  };
};

const calculateInterestMatch = (
  interests: string[],
  opportunityTitle: string
): {
  dimension: MatchDimension | null;
  matchedInterestCategories: string[];
} => {
  if (interests.length === 0) {
    return {
      dimension: null,
      matchedInterestCategories: [],
    };
  }

  const matchedInterestCategories = getMatchedInterestCategories(
    interests,
    opportunityTitle
  );

  const score =
    matchedInterestCategories.length > 0 ? 100 : 0;

  return {
    dimension: {
      score,
      weight: 0.3,
      reason:
        score > 0
          ? "The opportunity relates to your stated interests."
          : "No direct alignment with your stated interests was found.",
    },
    matchedInterestCategories,
  };
};

const calculateIndustryMatch = (
  preferredIndustries: string[],
  opportunityIndustry: string
): MatchDimension | null => {
  if (
    preferredIndustries.length === 0 ||
    !opportunityIndustry.trim()
  ) {
    return null;
  }

  const preferred = preferredIndustries.map(normaliseIndustry);
  const actual = normaliseIndustry(opportunityIndustry);

  const matched = preferred.some(value => value === actual);

  return {
    score: matched ? 100 : 0,
    weight: MATCH_WEIGHTS.industry,
    reason: matched
      ? "The opportunity matches one of your preferred industries."
      : "The opportunity is outside your stated preferred industries.",
  };
};

const calculateLocationMatch = (
  preferredLocations: string[],
  opportunityLocation: string
): MatchDimension | null => {
  if (
    preferredLocations.length === 0 ||
    !opportunityLocation.trim()
  ) {
    return null;
  }

  const actual = normaliseLocation(opportunityLocation);

  const matched = preferredLocations.some(preference => {
    const preferred = normaliseLocation(preference);

    return (
      preferred === actual ||
      actual.includes(preferred) ||
      preferred.includes(actual)
    );
  });

  return {
    score: matched ? 100 : 0,
    weight: MATCH_WEIGHTS.location,
    reason: matched
      ? "The opportunity matches one of your preferred locations."
      : "The opportunity location does not match your stated preferences.",
  };
};

const getRecommendationSuitability = (
  matchScore: number,
  seniorityCompatibility: SeniorityCompatibility
): RecommendationSuitability => {
  if (seniorityCompatibility === "possible_mismatch") {
    return "relevant_seniority_mismatch";
  }

  if (matchScore >= 70) return "strong_match";
  if (matchScore >= 40) return "potential_match";

  return "limited_match";
};

export class OpportunityMatchingService {
  async getRecommendations(userId: string, limit = 10) {
    const safeLimit = Math.min(50, Math.max(1, limit));

    const profile = await Profile.findOne({ userId }).lean();

    if (!profile) {
      return {
        recommendations: [],
        total: 0,
        message:
          "Complete your profile to receive opportunity recommendations.",
      };
    }

    const opportunities = await Opportunity.find({
      status: "published",
      $or: [
        { applicationDeadline: null },
        { applicationDeadline: { $gt: new Date() } },
      ],
    })
      .sort({ createdAt: -1 })
      .lean();

    const careerGoals = profile.careerGoals ?? [];

    const targetRoles = careerGoals
      .map(goal => goal.targetRole)
      .filter(Boolean);

    const preferredIndustries = careerGoals.flatMap(
      goal => goal.preferredIndustries ?? []
    );

    const preferredLocations = careerGoals.flatMap(
      goal => goal.preferredLocations ?? []
    );

    const professionalExperienceYears =
      calculateProfessionalExperience(profile.experience ?? []);

    const ranked: OpportunityMatch[] = opportunities.map(
      opportunity => {
        const skills = calculateSkillsMatch(
          profile.skills ?? [],
          opportunity.requiredSkills ?? [],
          opportunity.preferredSkills ?? []
        );

        const careerGoalResult = calculateCareerGoalMatch(
          targetRoles,
          opportunity.title
        );

        const interestResult = calculateInterestMatch(
          profile.interests ?? [],
          opportunity.title
        );

        // Career goals and interests share the existing 35% dimension.
        // Their internal weighting is 70% and 30%, respectively.
        const careerSignals: MatchDimension[] = [];

        if (careerGoalResult) {
          careerSignals.push({
            ...careerGoalResult.dimension,
            weight: 0.7,
          });
        }

        if (interestResult.dimension) {
          careerSignals.push({
            ...interestResult.dimension,
            weight: 0.3,
          });
        }

        const careerSignalWeight = careerSignals.reduce(
          (total, signal) => total + signal.weight,
          0
        );

        const careerScore =
          careerSignalWeight > 0
            ? careerSignals.reduce(
              (total, signal) =>
                total + signal.score * signal.weight,
              0
            ) / careerSignalWeight
            : null;

        const industry = calculateIndustryMatch(
          preferredIndustries,
          opportunity.industry
        );

        const location = calculateLocationMatch(
          preferredLocations,
          opportunity.location
        );

        const dimensions: MatchDimension[] = [];

        if (skills) {
          dimensions.push({
            score: skills.score,
            weight: MATCH_WEIGHTS.skills,
            reason:
              `Required skills: ${skills.matchedRequired.length}/${skills.matchedRequired.length + skills.missingRequired.length} matched.`,
          });
        }

        if (careerScore !== null) {
          dimensions.push({
            score: careerScore,
            weight: MATCH_WEIGHTS.careerGoals,
            reason:
              "Career relevance was calculated using your goals and interests.",
          });
        }

        if (industry) dimensions.push(industry);
        if (location) dimensions.push(location);

        const totalWeight = dimensions.reduce(
          (total, dimension) => total + dimension.weight,
          0
        );

        const matchScore =
          totalWeight === 0
            ? 0
            : Math.round(
              dimensions.reduce(
                (total, dimension) =>
                  total + dimension.score * dimension.weight,
                0
              ) / totalWeight
            );

        const seniorityCompatibility =
          getSeniorityCompatibility(
            professionalExperienceYears,
            opportunity.experienceLevel
          );

        const recommendationSuitability =
          getRecommendationSuitability(
            matchScore,
            seniorityCompatibility
          );

        const matchReasons = [
          ...(skills
            ? [
              `Required skills: ${skills.matchedRequired.length}/${skills.matchedRequired.length + skills.missingRequired.length} matched.`,
              `Preferred skills: ${skills.matchedPreferred.length}/${skills.matchedPreferred.length + skills.missingPreferred.length} matched.`,
            ]
            : []),
          ...(careerGoalResult
            ? [careerGoalResult.dimension.reason]
            : []),
          ...(interestResult.dimension
            ? [interestResult.dimension.reason]
            : []),
          ...(industry ? [industry.reason] : []),
          ...(location ? [location.reason] : []),
        ];

        return {
          opportunity,
          matchScore,
          matchReasons,
          matchBreakdown: {
            skills,
            careerGoals:
              careerGoalResult?.dimension.score ?? null,
            interests:
              interestResult.dimension?.score ?? null,
            industry: industry?.score ?? null,
            location: location?.score ?? null,
            totalWeight,
          },
          matchedTargetRoles:
            careerGoalResult?.matchedTargetRoles ?? [],
          matchedInterestCategories:
            interestResult.matchedInterestCategories,
          seniorityCompatibility,
          recommendationSuitability,
        };
      }
    );

    const matchingOpportunities = ranked
      .filter(item => item.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);

    return {
      recommendations: matchingOpportunities.slice(0, safeLimit),
      total: matchingOpportunities.length,
    };
  }
}

export const opportunityMatchingService = new OpportunityMatchingService();
