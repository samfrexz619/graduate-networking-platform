import dotenv from "dotenv";
import OpenAI from "openai";


dotenv.config();

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("OPENAI_API_KEY was not loaded from .env");
}

const client = new OpenAI({
  apiKey,
});

console.log({
  apiKeyLoaded: Boolean(process.env.OPENAI_API_KEY),
  apiKeyLength: process.env.OPENAI_API_KEY?.length,
});



async function testApiKey() {
  try {
    const res = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6-luna",
      input: "Reply with exactly: Orbit-Grad AI connection successful.",
      max_output_tokens: 30
    });

    console.log(res.output_text);
  } catch (error) {
    console.error("OpenAI connection failed:", error);
  }
}

testApiKey();
// to run the script: npx tsx src/scripts/testOpenAI.ts
// POST /api/v1/ai/career/recommendations