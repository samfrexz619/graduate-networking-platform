import mongoose, { Schema, Types } from "mongoose";

export type OpportunityType =
  | "graduate_job"
  | "internship"
  | "graduate_scheme"
  | "placement"
  | "apprenticeship"
  | "full_time"
  | "part_time";

export type OpportunityStatus =
  | "draft"
  | "published"
  | "closed";

export type WorkMode =
  | "onsite"
  | "remote"
  | "hybrid";

export interface IOpportunity {
  // _id: Types.ObjectId;
  title: string;
  companyName: string;
  description: string;
  type: OpportunityType;
  industry: string;
  location: string;
  workMode: WorkMode;
  requiredSkills: string[];
  preferredSkills: string[];
  experienceLevel: string;
  salary?: {
    minimum?: number;
    maximum?: number;
    currency: string;
  };
  applicationUrl: string;
  applicationDeadline?: Date;
  status: OpportunityStatus;
  createdBy: Types.ObjectId;
}

const opportunitySchema = new Schema<IOpportunity>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: [
        "graduate_job",
        "internship",
        "graduate_scheme",
        "placement",
        "apprenticeship",
        "full_time",
        "part_time",
      ],
      required: true,
    },
    industry: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    workMode: {
      type: String,
      enum: ["onsite", "remote", "hybrid"],
      required: true,
    },
    requiredSkills: {
      type: [String],
      default: [],
    },
    preferredSkills: {
      type: [String],
      default: [],
    },
    experienceLevel: {
      type: String,
      required: true,
    },
    salary: {
      minimum: Number,
      maximum: Number,
      currency: {
        type: String,
        default: "GBP",
      },
    },
    applicationUrl: {
      type: String,
      required: true,
    },
    applicationDeadline: Date,
    status: {
      type: String,
      enum: ["draft", "published", "closed"],
      default: "draft",
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

opportunitySchema.index({
  status: 1,
  type: 1,
  industry: 1,
  createdAt: -1
});

opportunitySchema.index({
  createdBy: 1,
  createdAt: -1,
});

export const Opportunity = mongoose.model<IOpportunity>(
  "Opportunity",
  opportunitySchema
)