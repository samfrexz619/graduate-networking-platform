
import type { IProfile } from "../../types/profile.types.js";
import { UserRole } from "../../models/User.js";

type NetworkingCandidate = {
  userId: string;
  role: UserRole;
  profile: IProfile;
};

export type NetworkingMatch = {
  userId: string;
  role: UserRole;
  score: number;
  matchReasons: string[];
};

const MATCH_WEIGHTS = {
  skills: 35,
  careerGoals: 30,
  interests: 20,
  professionalRelevance: 15,
};

const TERM_ALIASES: Record<string, string> = {
  "react.js": "react",
  reactjs: "react",
  "node.js": "nodejs",
  node: "nodejs",
  "express.js": "express",
  expressjs: "express",
  "next.js": "nextjs",
  nextjs: "nextjs",
  "frontend development": "frontend engineering",
  "front end development": "frontend engineering",
  "front-end development": "frontend engineering",
  "backend development": "backend engineering",
  "back end development": "backend engineering",
  "back-end development": "backend engineering",
  "ui/ux design": "ui ux design",
  "cloud technologies": "cloud computing",
  "open source contribution": "open source",
};

const normaliseTerm = (value: string): string => {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s./+-]/g, " ")
    .replace(/\s+/g, " ");

  return TERM_ALIASES[cleaned] ?? cleaned;
};

const toUniqueTerms = (items: string[]): Set<string> =>
  new Set(
    items
      .filter(Boolean)
      .map(normaliseTerm)
      .filter(Boolean),
  );

const getOverlap = (
  currentItems: string[],
  candidateItems: string[],
) => {
  const currentTerms = toUniqueTerms(currentItems);
  const candidateTerms = toUniqueTerms(candidateItems);

  const matches = [...currentTerms].filter((term) =>
    candidateTerms.has(term),
  );

  return {
    score: currentTerms.size
      ? matches.length / currentTerms.size
      : 0,
    matches,
  };
};

const getCareerGoalMatches = (
  currentProfile: IProfile,
  candidateProfile: IProfile,
) => {
  const goals = (currentProfile.careerGoals ?? [])
    .map((goal) => normaliseTerm(goal.targetRole))
    .filter(Boolean);

  const candidateProfessionalTitles = [
    candidateProfile.headline ?? "",
    ...(candidateProfile.experience ?? []).map(
      (experience) => experience.title,
    ),
  ].map(normaliseTerm);

  const matches = goals.filter((goal) =>
    candidateProfessionalTitles.some(
      (title) => title.includes(goal) || goal.includes(title),
    ),
  );

  return {
    score: goals.length ? matches.length / goals.length : 0,
    matches,
  };
};

const getProfessionalRelevance = (
  currentProfile: IProfile,
  candidateProfile: IProfile,
) => {
  const goalTerms = toUniqueTerms(
    (currentProfile.careerGoals ?? []).flatMap((goal) => [
      goal.description ?? "",
      ...(goal.preferredIndustries ?? []),
    ]),
  );

  const candidateExperienceText = toUniqueTerms(
    (candidateProfile.experience ?? []).flatMap((experience) => [
      experience.title,
      experience.description ?? "",
    ]),
  );

  if (!goalTerms.size) {
    return { score: 0, matches: [] as string[] };
  }

  const matches = [...goalTerms].filter((term) =>
    candidateExperienceText.has(term),
  );

  return {
    score: matches.length / goalTerms.size,
    matches,
  };
};

export const recommendNetworkingPeople = (
  currentProfile: IProfile,
  candidates: NetworkingCandidate[],
): NetworkingMatch[] => {
  return candidates
    .map((candidate) => {
      const candidateProfile = candidate.profile;

      const skills = getOverlap(
        currentProfile.skills ?? [],
        candidateProfile.skills ?? [],
      );

      const interests = getOverlap(
        currentProfile.interests ?? [],
        candidateProfile.interests ?? [],
      );

      const careerGoals = getCareerGoalMatches(
        currentProfile,
        candidateProfile,
      );

      const professionalRelevance = getProfessionalRelevance(
        currentProfile,
        candidateProfile,
      );

      const score = Math.round(
        skills.score * MATCH_WEIGHTS.skills +
        careerGoals.score * MATCH_WEIGHTS.careerGoals +
        interests.score * MATCH_WEIGHTS.interests +
        professionalRelevance.score *
        MATCH_WEIGHTS.professionalRelevance,
      );

      const matchReasons: string[] = [];

      if (skills.matches.length) {
        matchReasons.push(
          `You share skills: ${skills.matches.join(", ")}`,
        );
      }

      if (careerGoals.matches.length) {
        matchReasons.push(
          `Their professional role aligns with: ${careerGoals.matches.join(", ")}`,
        );
      }

      if (interests.matches.length) {
        matchReasons.push(
          `You share interests: ${interests.matches.join(", ")}`,
        );
      }

      if (professionalRelevance.matches.length) {
        matchReasons.push(
          "Their experience relates to your career interests",
        );
      }

      return {
        userId: candidate.userId,
        role: candidate.role,
        score,
        matchReasons,
      };
    })
    .sort((a, b) => b.score - a.score);
};
