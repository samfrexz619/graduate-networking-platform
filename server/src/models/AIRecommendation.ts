
import mongoose, { Schema, Types } from "mongoose";

import type {
  CareerGoalRecommendation,
} from "../types/ai.types.js";

interface AIRecommendationFields {
  userId: Types.ObjectId;
  careerSummary: string;
  goalRecommendations: CareerGoalRecommendation[];
  overallRecommendations: string[];
  profileSnapshotHash: string;
  recommendationVersion: number;
  provider: "openai";
  modelName: string;
  generatedAt: Date;
}

const skillGapSchema = new Schema(
  {
    skill: {
      type: String,
      required: true,
      trim: true,
    },
    priority: {
      type: String,
      enum: ["high", "medium", "low"],
      required: true,
    },
    reason: {
      type: String,
      required: true,
    },
    profileEvidence: {
      type: String,
      required: true,
    },
    developmentAction: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const careerGoalRecommendationSchema = new Schema(
  {
    targetRole: {
      type: String,
      required: true,
    },
    suitability: {
      type: String,
      enum: ["strong", "moderate", "developing"],
      required: true,
    },
    assessment: {
      type: String,
      required: true,
    },
    matchingSkills: {
      type: [String],
      default: [],
    },
    skillsToDevelop: {
      type: [String],
      default: [],
    },
    skillGapAnalysis: {
      type: [skillGapSchema],
      default: [],
    },
    suggestedOpportunityTypes: {
      type: [String],
      default: [],
    },
    recommendedNextSteps: {
      type: [String],
      default: [],
    },
  },
  { _id: false }
);

const aiRecommendationSchema = new Schema<AIRecommendationFields>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    careerSummary: {
      type: String,
      required: true,
    },
    goalRecommendations: {
      type: [careerGoalRecommendationSchema],
      required: true,
    },
    overallRecommendations: {
      type: [String],
      default: [],
    },
    profileSnapshotHash: {
      type: String,
      required: true,
    },
    recommendationVersion: {
      type: Number,
      required: true,
      default: 2,
    },
    provider: {
      type: String,
      enum: ["openai"],
      default: "openai",
      required: true,
    },
    modelName: {
      type: String,
      required: true,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

aiRecommendationSchema.index({ userId: 1, generatedAt: -1 });

export const AIRecommendation = mongoose.model<AIRecommendationFields>(
  "AIRecommendation",
  aiRecommendationSchema
);



// import mongoose, { Schema, Types } from "mongoose";
// import type {
//   CareerGoalRecommendation,
// } from "../types/ai.types.js";

// interface AIRecommendationFields {
//   userId: Types.ObjectId;
//   careerSummary: string;
//   goalRecommendations: CareerGoalRecommendation[];
//   overallRecommendations: string[];
//   profileSnapshotHash: string;
//   provider: "openai";
//   modelName: string;
//   generatedAt: Date;
// }

// const careerGoalRecommendationSchema = new Schema(
//   {
//     targetRole: {
//       type: String,
//       required: true,
//     },
//     suitability: {
//       type: String,
//       enum: ["strong", "moderate", "developing"],
//       required: true,
//     },
//     assessment: {
//       type: String,
//       required: true,
//     },
//     matchingSkills: {
//       type: [String],
//       default: [],
//     },
//     skillsToDevelop: {
//       type: [String],
//       default: [],
//     },
//     suggestedOpportunityTypes: {
//       type: [String],
//       default: [],
//     },
//     recommendedNextSteps: {
//       type: [String],
//       default: [],
//     },
//   },
//   { _id: false }
// );

// const aiRecommendationSchema = new Schema<AIRecommendationFields>(
//   {
//     userId: {
//       type: Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     careerSummary: {
//       type: String,
//       required: true,
//     },
//     goalRecommendations: {
//       type: [careerGoalRecommendationSchema],
//       required: true,
//     },
//     overallRecommendations: {
//       type: [String],
//       default: [],
//     },
//     profileSnapshotHash: {
//       type: String,
//       required: true,
//     },
//     provider: {
//       type: String,
//       enum: ["openai"],
//       default: "openai",
//       required: true,
//     },
//     modelName: {
//       type: String,
//       required: true,
//     },
//     generatedAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { timestamps: true }
// );

// aiRecommendationSchema.index({ userId: 1, generatedAt: -1 });


// export const AIRecommendation = mongoose.model<AIRecommendationFields>(
//   "AIRecommendation",
//   aiRecommendationSchema
// )