

export const careerRecommendationSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    careerSummary: {
      type: "string",
      description:
        "A concise overview of the user's professional background and career direction.",
    },

    goalRecommendations: {
      type: "array",
      description:
        "A separate career analysis for every career goal provided by the user.",

      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          targetRole: {
            type: "string",
          },

          suitability: {
            type: "string",
            enum: ["strong", "moderate", "developing"],
          },

          assessment: {
            type: "string",
          },

          matchingSkills: {
            type: "array",
            items: { type: "string" },
          },

          skillsToDevelop: {
            type: "array",
            items: { type: "string" },
          },

          suggestedOpportunityTypes: {
            type: "array",
            items: { type: "string" },
          },

          recommendedNextSteps: {
            type: "array",
            items: { type: "string" },
          },
        },

        required: [
          "targetRole",
          "suitability",
          "assessment",
          "matchingSkills",
          "skillsToDevelop",
          "suggestedOpportunityTypes",
          "recommendedNextSteps",
        ],
      },
    },

    overallRecommendations: {
      type: "array",
      description:
        "Practical recommendations applicable across the user's career goals.",
      items: {
        type: "string",
      },
    },
  },

  required: [
    "careerSummary",
    "goalRecommendations",
    "overallRecommendations",
  ],
} as const;