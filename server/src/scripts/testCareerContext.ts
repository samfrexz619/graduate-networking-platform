import "dotenv/config";
import mongoose from "mongoose";

import { env } from "../config/env.js";
import { getCareerContext } from "../services/ai/career-context.service.js";


async function testCareerContext() {
  try {
    await mongoose.connect(env.MONGODB_URI);

    const userId = "6aff122eda7e2c5365036ae3";

    const context = await getCareerContext(userId);

    console.log(
      "Career context successfully generated:"
    );

    console.dir(context, { depth: null })
  } catch (error) {
    console.error("Career context test failed:", error);
  } finally {
    await mongoose.disconnect();
  }
}

testCareerContext();