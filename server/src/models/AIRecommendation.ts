import mongoose, { Document, Schema, Types } from "mongoose";
import type {
  CareerGoalRecommendation,
} from "../types/ai.types.js";



export interface IAIRecommendation extends Document {
  userId: Types.ObjectId;
  careerSummary: string;
  goalRecommendations: CareerGoalRecommendation[];
  overallRecommendations: string[];
  profileSnapshotHash: string;
  provider: "openai";
  modelName: {
    type: String,
    required: true,
  },
  generatedAt: Date;
}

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

const aiRecommendationSchema = new Schema(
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
    provider: {
      type: String,
      enum: ["openai"],
      default: "openai",
      required: true,
    },
    model: {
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


export const AIRecommendation = mongoose.model<IAIRecommendation>(
  "AIRecommendation",
  aiRecommendationSchema
)