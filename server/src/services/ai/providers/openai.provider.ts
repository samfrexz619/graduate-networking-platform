import { openai } from "../../../config/openai.js";
import { env } from "../../../config/env.js";

import { buildCareerPrompt } from "../prompts/career.prompt.js";
import { careerRecommendationSchema } from "../schemas/career.schema.js";

import type {
  AIProvider,
  CareerContext,
  CareerRecommendations,
} from "../../../types/ai.types.js";


export class OpenAIProvider implements AIProvider {
  async generateCareerRecommendations(context: CareerContext): Promise<CareerRecommendations> {
    const prompt = buildCareerPrompt(context);

    const res = await openai.responses.create({
      model: env.OPENAI_MODEL!,
      input: prompt,
      max_output_tokens: 2000,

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

    // Ensure that every requested career goal has a corresponding analysis.
    if (recommendations.goalRecommendations.length !== context.careerGoals.length) {
      throw new Error(
        "OpenAI did not return recommendations for every career goal."
      );
    }

    const recommendedRoles = recommendations.goalRecommendations.map(
      item => item.targetRole.trim().toLowerCase()
    );

    for (const goal of context.careerGoals) {
      if (!recommendedRoles.includes(goal.targetRole.trim().toLowerCase())) {
        throw new Error(`Missing recommendation for career goal: ${goal.targetRole}`)
      }
    }

    return recommendations;
  }
}