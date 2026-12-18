
export const careerKeys = {
  all: ["career"] as const,
  recommendations: () => [...careerKeys.all, "recommendations"] as const
}