import "dotenv/config";
import mongoose from "mongoose";

import { env } from "../config/env.js";
import { getCareerContext } from "../services/ai/career-context.service.js";
import { OpenAIProvider } from "../services/ai/providers/openai.provider.js";


async function testCareerRecommendations() {
  try {
    await mongoose.connect(env.MONGODB_URI);

    const userId = "6aff122eda7e2c5365036ae3";
    console.log("Retrieving career context...");

    const context = await getCareerContext(userId);

    console.log("Generating AI career recommendations...");

    const provider = new OpenAIProvider();

    const recommendations = await provider.generateCareerRecommendations(context);
    console.log("\nCareer recommendations generated:\n");

    console.dir(recommendations, { depth: null });
  } catch (error) {
    console.error("Career recommendation test failed:", error);
  } finally {
    await mongoose.disconnect();
  }
}

testCareerRecommendations();