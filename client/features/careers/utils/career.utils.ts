import type { CareerSuitability } from "../types/career.types";


export const getSuitabilityLabel = (suitability: CareerSuitability): string => {
  const labels: Record<CareerSuitability, string> = {
    strong: "Strong alignment",
    moderate: "Moderate alignment",
    developing: "Development needed",
  }

  return labels[suitability];
}

export const getSuitabilityVariant = (suitability: CareerSuitability) => {
  const variants = {
    strong: "success",
    moderate: "warning",
    developing: "secondary",
  } as const;

  return variants[suitability];
}