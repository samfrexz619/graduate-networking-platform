
import { openai } from "../../../config/openai.js";
import { env } from "../../../config/env.js";

import { buildCareerPrompt } from "../prompts/career.prompt.js";
import { careerRecommendationSchema } from "../schemas/career.schema.js";

import type {
  AIProvider,
  CareerContext,
  CareerRecommendations,
} from "../../../types/ai.types.js";

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(item => typeof item === "string");

const isValidSkillGap = (value: unknown): boolean => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const gap = value as Record<string, unknown>;

  return (
    isNonEmptyString(gap.skill) &&
    ["high", "medium", "low"].includes(String(gap.priority)) &&
    isNonEmptyString(gap.reason) &&
    isNonEmptyString(gap.profileEvidence) &&
    isNonEmptyString(gap.developmentAction)
  );
};

const isValidCareerGoalRecommendation = (value: unknown): boolean => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const recommendation = value as Record<string, unknown>;

  if (
    !isNonEmptyString(recommendation.targetRole) ||
    !["strong", "moderate", "developing"].includes(
      String(recommendation.suitability)
    ) ||
    !isNonEmptyString(recommendation.assessment) ||
    !isStringArray(recommendation.matchingSkills) ||
    !isStringArray(recommendation.skillsToDevelop) ||
    !Array.isArray(recommendation.skillGapAnalysis) ||
    !recommendation.skillGapAnalysis.every(isValidSkillGap) ||
    !isStringArray(recommendation.suggestedOpportunityTypes) ||
    !isStringArray(recommendation.recommendedNextSteps)
  ) {
    return false;
  }

  // Keep skillsToDevelop consistent with skillGapAnalysis.
  const gapSkills = (
    recommendation.skillGapAnalysis as Array<Record<string, unknown>>
  ).map(gap => String(gap.skill).trim().toLowerCase());

  const developmentSkills = (
    recommendation.skillsToDevelop as string[]
  ).map(skill => skill.trim().toLowerCase());

  return (
    gapSkills.length === developmentSkills.length &&
    gapSkills.every(skill => developmentSkills.includes(skill))
  );
};

export class OpenAIProvider implements AIProvider {
  async generateCareerRecommendations(
    context: CareerContext
  ): Promise<CareerRecommendations> {
    const prompt = buildCareerPrompt(context);

    const res = await openai.responses.create({
      model: env.OPENAI_MODEL!,
      input: prompt,
      max_output_tokens: 3000,

      text: {
        format: {
          type: "json_schema",
          name: "career_recommendations",
          strict: true,
          schema: careerRecommendationSchema,
        },
      },
    });

    if (res.status !== "completed") {
      throw new Error(
        `OpenAI response was not completed. Status: ${res.status}`
      );
    }

    if (!res.output_text) {
      throw new Error("OpenAI returned an empty recommendation.");
    }

    const result: unknown = JSON.parse(res.output_text);

    if (
      typeof result !== "object" ||
      result === null ||
      !("careerSummary" in result) ||
      !("goalRecommendations" in result) ||
      !("overallRecommendations" in result)
    ) {
      throw new Error("OpenAI returned an invalid recommendation structure.");
    }

    const recommendations = result as CareerRecommendations;

    if (
      !isNonEmptyString(recommendations.careerSummary) ||
      !Array.isArray(recommendations.goalRecommendations) ||
      !recommendations.goalRecommendations.every(
        isValidCareerGoalRecommendation
      ) ||
      !isStringArray(recommendations.overallRecommendations)
    ) {
      throw new Error(
        "OpenAI returned an invalid career recommendation structure."
      );
    }

    // Ensure every requested career goal has a corresponding analysis.
    if (
      recommendations.goalRecommendations.length !==
      context.careerGoals.length
    ) {
      throw new Error(
        "OpenAI did not return recommendations for every career goal."
      );
    }

    const recommendedRoles = recommendations.goalRecommendations.map(
      item => item.targetRole.trim().toLowerCase()
    );

    for (const goal of context.careerGoals) {
      if (!recommendedRoles.includes(goal.targetRole.trim().toLowerCase())) {
        throw new Error(
          `Missing recommendation for career goal: ${goal.targetRole}`
        );
      }
    }

    return recommendations;
  }
}


// import { openai } from "../../../config/openai.js";
// import { env } from "../../../config/env.js";

// import { buildCareerPrompt } from "../prompts/career.prompt.js";
// import { careerRecommendationSchema } from "../schemas/career.schema.js";

// import type {
//   AIProvider,
//   CareerContext,
//   CareerRecommendations,
// } from "../../../types/ai.types.js";


// export class OpenAIProvider implements AIProvider {
//   async generateCareerRecommendations(context: CareerContext): Promise<CareerRecommendations> {
//     const prompt = buildCareerPrompt(context);

//     const res = await openai.responses.create({
//       model: env.OPENAI_MODEL!,
//       input: prompt,
//       max_output_tokens: 2000,

//       text: {
//         format: {
//           type: "json_schema",
//           name: "career_recommendations",
//           strict: true,
//           schema: careerRecommendationSchema,
//         },
//       },
//     });

//     if (res.status !== "completed") {
//       throw new Error(
//         `OpenAI response was not completed. Status: ${res.status}`
//       );
//     }

//     if (!res.output_text) {
//       throw new Error("OpenAI returned an empty recommendation.");
//     }

//     const result: unknown = JSON.parse(res.output_text);

//     if (
//       typeof result !== "object" ||
//       result === null ||
//       !("careerSummary" in result) ||
//       !("goalRecommendations" in result) ||
//       !("overallRecommendations" in result)
//     ) {
//       throw new Error("OpenAI returned an invalid recommendation structure.");
//     }

//     const recommendations = result as CareerRecommendations;

//     // Ensure that every requested career goal has a corresponding analysis.
//     if (recommendations.goalRecommendations.length !== context.careerGoals.length) {
//       throw new Error(
//         "OpenAI did not return recommendations for every career goal."
//       );
//     }

//     const recommendedRoles = recommendations.goalRecommendations.map(
//       item => item.targetRole.trim().toLowerCase()
//     );

//     for (const goal of context.careerGoals) {
//       if (!recommendedRoles.includes(goal.targetRole.trim().toLowerCase())) {
//         throw new Error(`Missing recommendation for career goal: ${goal.targetRole}`)
//       }
//     }

//     return recommendations;
//   }
// }