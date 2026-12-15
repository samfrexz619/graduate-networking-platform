import "dotenv/config";

export const env = {
  PORT: process.env.PORT!,
  MONGODB_URI: process.env.MONGODB_URI!,
  JWT_SECRET: process.env.JWT_SECRET!,
  RESEND_API_KEY: process.env.RESEND_API_KEY!,
  CLIENT_URL: process.env.CLIENT_URL!,

  AI_PROVIDER: process.env.AI_PROVIDER || "openai",
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  OPENAI_MODEL: process.env.OPENAI_MODEL || "gpt-6-luna",
}