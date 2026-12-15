import { User } from "../../models/User.js";
import { Profile } from "../../models/Profile.js";

import type {
  CareerContext,
} from "../../types/ai.types.js";


export class CareerContextError extends Error {
  constructor(message: string, public readonly statusCode: number) {
    super(message);
    this.name = "CareerContextError";
  }
};

export const getCareerContext = async (userId: string): Promise<CareerContext> => {
  // Retrieve the user and profile concurrently.
  const [user, profile] = await Promise.all([
    User.findById(userId).select("firstName role"),
    Profile.findOne({ userId })
  ]);

  if (!user) {
    throw new CareerContextError("User not found", 404);
  }

  if (!profile) {
    throw new CareerContextError(
      "Please complete your professional profile before requesting career recommendations.",
      400
    );
  }

  // // Check whether the profile contains enough information
  // to generate meaningful career recommendations.
  const hasCareerGoal = Boolean(profile.careerGoals?.some(goal => goal.targetRole?.trim()));

  const hasProfessionalBackground = Boolean(
    profile.skills?.length ||
    profile.education?.length ||
    profile.experience?.length
  );

  if (!hasCareerGoal && !hasProfessionalBackground) {
    throw new CareerContextError(
      "Please add at least one career goal and some professional background information to your profile.",
      400
    );
  }

  const context: CareerContext = {
    firstName: user.firstName,
    role: user.role,

    headline: profile.headline || null,
    bio: profile.bio || null,
    location: profile.location || null,

    skills: profile.skills ?? [],
    interests: profile.interests ?? [],

    education: (profile.education ?? []).map(education => ({
      institution: education.institution,
      degree: education.degree,
      fieldOfStudy: education.fieldOfStudy,
      startYear: education.startYear,
      ...(education.endYear !== undefined && {
        endYear: education.endYear,
      }),
    })),

    experience: (profile.experience ?? []).map(experience => ({
      company: experience.company,
      title: experience.title,
      ...(experience.description && {
        description: experience.description,
      }),
      skills: experience.skills ?? [],
    })),

    careerGoals: (profile.careerGoals ?? []).map(goal => ({
      targetRole: goal.targetRole,
      ...(goal.description && {
        description: goal.description,
      }),
      preferredLocations: goal.preferredLocations ?? [],
      preferredIndustries: goal.preferredIndustries ?? [],
    })),
  }
  return context;
}