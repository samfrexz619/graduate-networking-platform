import { getCareerContext } from "./career-context.service.js";
import { OpenAIProvider } from "./providers/openai.provider.js";

import type { CareerRecommendations } from "../../types/ai.types.js";


export class CareerService {
  private provider = new OpenAIProvider();

  async generateRecommendations(userId: string): Promise<CareerRecommendations> {
    // Retrieve and prepare the user's career context.
    const context = await getCareerContext(userId);

    // Generate recommendations using the configured AI provider.
    const recommendations = await this.provider.generateCareerRecommendations(context);

    return recommendations;
  }
}

export const careerService = new CareerService();