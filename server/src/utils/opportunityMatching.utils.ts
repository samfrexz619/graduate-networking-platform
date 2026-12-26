
const SKILL_ALIASES: Record<string, string[]> = {
  react: ["react", "react js", "reactjs"],
  nextjs: ["next js", "nextjs"],
  nodejs: ["node js", "nodejs"],
  express: ["express js", "expressjs"],
  javascript: ["javascript", "js"],
  typescript: ["typescript", "ts"],
  git: ["git", "git github", "github"],
  html: ["html", "html5"],
  css: ["css", "css3"],
  restapis: ["rest api", "rest apis", "restful api", "restful apis"],
  mongodb: ["mongodb", "mongo db"],
  postgresql: ["postgresql", "postgres"],
  tailwindcss: ["tailwind css", "tailwindcss"],
};

const ROLE_FAMILIES: Record<string, string[]> = {
  frontend: [
    "frontend developer",
    "front end developer",
    "frontend engineer",
    "front end engineer",
    "ui developer",
    "react developer",
  ],
  backend: [
    "backend developer",
    "back end developer",
    "backend engineer",
    "back end engineer",
    "api developer",
  ],
  fullstack: [
    "full stack developer",
    "fullstack developer",
    "full stack engineer",
    "fullstack engineer",
  ],
  software: [
    "software developer",
    "software engineer",
    "software development",
    "software engineering",
  ],
  management: [
    "engineering manager",
    "software engineering manager",
    "technical manager",
    "development manager",
  ],
  design: [
    "ui designer",
    "ux designer",
    "ui ux designer",
    "product designer",
  ],
};

const INDUSTRY_ALIASES: Record<string, string[]> = {
  technology: ["technology", "tech", "information technology"],
  saas: ["saas", "software as a service"],
  fintech: ["fintech", "financial technology"],
  aiml: ["ai ml", "ai/ml", "artificial intelligence", "machine learning"],
  cloud: ["cloud computing", "cloud services"],
  developerTools: ["developer tools", "developer tooling"],
};

const LOCATION_ALIASES: Record<string, string[]> = {
  uk: ["uk", "united kingdom", "great britain", "britain"],
  usa: ["usa", "united states", "united states of america"],
  remote: ["remote", "work from anywhere"],
};

export const normaliseText = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ");

const normaliseAliasMap = (
  aliases: Record<string, string[]>
): Record<string, string> => {
  const result: Record<string, string> = {};

  for (const [canonical, values] of Object.entries(aliases)) {
    result[normaliseText(canonical)] = canonical;

    for (const value of values) {
      result[normaliseText(value)] = canonical;
    }
  }

  return result;
};

const skillLookup = normaliseAliasMap(SKILL_ALIASES);
const industryLookup = normaliseAliasMap(INDUSTRY_ALIASES);
const locationLookup = normaliseAliasMap(LOCATION_ALIASES);

export const normaliseSkill = (value: string): string =>
  skillLookup[normaliseText(value)] ?? normaliseText(value);

export const normaliseIndustry = (value: string): string =>
  industryLookup[normaliseText(value)] ?? normaliseText(value);

export const normaliseLocation = (value: string): string =>
  locationLookup[normaliseText(value)] ?? normaliseText(value);

export const getRoleFamilies = (value: string): string[] => {
  const text = normaliseText(value);
  const families: string[] = [];

  for (const [family, aliases] of Object.entries(ROLE_FAMILIES)) {
    const matches = aliases.some(alias => {
      const normalisedAlias = normaliseText(alias);
      return ` ${text} `.includes(` ${normalisedAlias} `);
    });

    if (matches) families.push(family);
  }

  return families;
};

export type SeniorityLevel =
  | "graduate"
  | "junior"
  | "mid"
  | "senior"
  | "lead"
  | "management"
  | "unknown";

export const getSeniorityLevel = (value: string): SeniorityLevel => {
  const text = normaliseText(value);

  if (/\b(intern|graduate|entry level|trainee)\b/.test(text)) {
    return "graduate";
  }

  if (/\b(junior|associate)\b/.test(text)) {
    return "junior";
  }

  if (/\b(mid|intermediate)\b/.test(text)) {
    return "mid";
  }

  if (/\b(senior|sr)\b/.test(text)) {
    return "senior";
  }

  if (/\b(lead|principal|staff)\b/.test(text)) {
    return "lead";
  }

  if (/\b(manager|director|head of|chief)\b/.test(text)) {
    return "management";
  }

  return "unknown";
};

export const getSeniorityCompatibility = (
  profileYears: number | null,
  opportunityLevel: string
): "aligned" | "possible_mismatch" | "unknown" => {
  const opportunitySeniority = getSeniorityLevel(opportunityLevel);

  if (profileYears === null || opportunitySeniority === "unknown") {
    return "unknown";
  }

  if (opportunitySeniority === "graduate" && profileYears >= 3) {
    return "possible_mismatch";
  }

  if (opportunitySeniority === "senior" && profileYears < 2) {
    return "possible_mismatch";
  }

  if (opportunitySeniority === "lead" && profileYears < 4) {
    return "possible_mismatch";
  }

  return "aligned";
};

export const uniqueNormalisedValues = (
  values: (string | undefined)[]
): string[] =>
  [...new Set(
    values
      .filter((value): value is string => Boolean(value?.trim()))
      .map(normaliseText)
      .filter(Boolean)
  )];


export const INTEREST_ROLE_FAMILIES: Record<string, string[]> = {
  "web development": ["frontend", "backend", "fullstack", "software"],
  "frontend development": ["frontend", "fullstack", "software"],
  "backend development": ["backend", "fullstack", "software"],
  "open source contribution": [
    "frontend",
    "backend",
    "fullstack",
    "software",
  ],
  "ui ux design": ["frontend", "design"],
  "ui design": ["frontend", "design"],
  "ux design": ["frontend", "design"],
  "artificial intelligence": ["data", "software"],
  "machine learning": ["data", "software"],
  "cloud computing": ["backend", "devops", "software"],
  "photography": ["design"],
};

export const getMatchedInterestCategories = (
  interests: string[],
  opportunityTitle: string
): string[] => {
  const opportunityFamilies = getRoleFamilies(opportunityTitle);

  return [
    ...new Set(
      interests
        .filter(Boolean)
        .filter(interest => {
          const key = normaliseText(interest);
          const families = INTEREST_ROLE_FAMILIES[key] ?? [];

          return families.some(family =>
            opportunityFamilies.includes(family)
          );
        })
    ),
  ];
};
