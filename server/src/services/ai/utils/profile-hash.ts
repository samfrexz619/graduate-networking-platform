import { createHash } from "node:crypto";
import type { CareerContext } from "../../../types/ai.types.js";


export const generateProfileHash = (context: CareerContext): string => {
  const normalisedContext = JSON.stringify(context);

  return createHash("sha256")
    .update(normalisedContext)
    .digest("hex")
}