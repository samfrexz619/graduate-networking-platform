import { AIRecommendation } from "../../models/AIRecommendation.js";
import { env } from "../../config/env.js";

import { getCareerContext } from "./career-context.service.js";
import { OpenAIProvider } from "./providers/openai.provider.js";
import { generateProfileHash } from "./utils/profile-hash.js";

import type { CareerRecommendationResponse, CareerRecommendations } from "../../types/ai.types.js";


export class CareerService {
  private provider = new OpenAIProvider();

  async generateRecommendations(userId: string): Promise<CareerRecommendationResponse | null> {
    // Retrieve and prepare the user's current career context.
    const careerContext = await getCareerContext(userId);

    // 2. Generate a hash representing the current profile.
    const profileSnapshotHash = generateProfileHash(careerContext)

    // 3. Check whether recommendations already exist for this profile.
    const existingRecommendation = await AIRecommendation.findOne({
      userId,
      profileSnapshotHash,
    }).sort({ generatedAt: -1 });

    // 4. Return cached recommendations if available.
    if (existingRecommendation) {
      return {
        recommendations: {
          careerSummary: existingRecommendation.careerSummary,
          goalRecommendations: existingRecommendation.goalRecommendations,
          overallRecommendations: existingRecommendation.overallRecommendations,
        } satisfies CareerRecommendations,
        cached: true,
        generatedAt: existingRecommendation.generatedAt,
      }
    }

    // 5. Generate new recommendations using OpenAI.
    const recommendations = await this.provider.generateCareerRecommendations(careerContext);

    // 6. Save the recommendations.
    const savedRecommendation = await AIRecommendation.create({
      userId,
      careerSummary: recommendations.careerSummary,
      goalRecommendations: recommendations.goalRecommendations,
      overallRecommendations: recommendations.overallRecommendations,
      profileSnapshotHash,
      provider: "openai",
      modelName: env.OPENAI_MODEL,
    });

    // 7. Return the generated recommendations.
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
    const recommendation = await AIRecommendation.findOne({
      userId,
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