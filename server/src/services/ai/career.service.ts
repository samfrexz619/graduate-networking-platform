
import { AIRecommendation } from "../../models/AIRecommendation.js";
import { env } from "../../config/env.js";

import { getCareerContext } from "./career-context.service.js";
import { OpenAIProvider } from "./providers/openai.provider.js";
import { generateProfileHash } from "./utils/profile-hash.js";

import type {
  CareerRecommendationResponse,
  CareerRecommendations,
} from "../../types/ai.types.js";

const CURRENT_RECOMMENDATION_VERSION = 2;

export class CareerService {
  private provider = new OpenAIProvider();

  async generateRecommendations(
    userId: string
  ): Promise<CareerRecommendationResponse | null> {
    // Retrieve and prepare the user's current career context.
    const careerContext = await getCareerContext(userId);

    // Generate a hash representing the current profile.
    const profileSnapshotHash = generateProfileHash(careerContext);

    // Check for a cached recommendation matching both the profile
    // and the current recommendation structure.
    const existingRecommendation = await AIRecommendation.findOne({
      userId,
      profileSnapshotHash,
      recommendationVersion: CURRENT_RECOMMENDATION_VERSION,
    }).sort({ generatedAt: -1 });

    // Return the cached recommendation when available.
    if (existingRecommendation) {
      return {
        recommendations: {
          careerSummary: existingRecommendation.careerSummary,
          goalRecommendations: existingRecommendation.goalRecommendations,
          overallRecommendations: existingRecommendation.overallRecommendations,
        } satisfies CareerRecommendations,
        cached: true,
        generatedAt: existingRecommendation.generatedAt,
      };
    }

    // Generate new recommendations using OpenAI.
    const recommendations =
      await this.provider.generateCareerRecommendations(careerContext);

    // Save the recommendations with the current structure version.
    const savedRecommendation = await AIRecommendation.create({
      userId,
      careerSummary: recommendations.careerSummary,
      goalRecommendations: recommendations.goalRecommendations,
      overallRecommendations: recommendations.overallRecommendations,
      profileSnapshotHash,
      recommendationVersion: CURRENT_RECOMMENDATION_VERSION,
      provider: "openai",
      modelName: env.OPENAI_MODEL,
    });

    // Return the newly generated recommendation.
    return {
      recommendations: {
        careerSummary: savedRecommendation.careerSummary,
        goalRecommendations: savedRecommendation.goalRecommendations,
        overallRecommendations: savedRecommendation.overallRecommendations,
      } satisfies CareerRecommendations,
      cached: false,
      generatedAt: savedRecommendation.generatedAt,
    };
  }

  async getLatestRecommendations(userId: string) {
    // Only retrieve recommendations using the current structure.
    const recommendation = await AIRecommendation.findOne({
      userId,
      recommendationVersion: CURRENT_RECOMMENDATION_VERSION,
    }).sort({ generatedAt: -1 });

    if (!recommendation) {
      return null;
    }

    return {
      recommendations: {
        careerSummary: recommendation.careerSummary,
        goalRecommendations: recommendation.goalRecommendations,
        overallRecommendations: recommendation.overallRecommendations,
      } satisfies CareerRecommendations,
      cached: true,
      generatedAt: recommendation.generatedAt,
    };
  }
}

export const careerService = new CareerService();
