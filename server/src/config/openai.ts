
import OpenAI from "openai";
import { env } from "./env.js";

if (env.AI_PROVIDER === "openai" && !env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY is required when AI_PROVIDER is openai")
}

export const openai = new OpenAI({
  apiKey: env.OPENAI_API_KEY
})