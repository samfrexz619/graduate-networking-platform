import type { IProfile } from "../types/profile.types";
import type { ProfileFormValues } from "../schemas/profile.schema";


export const emptyProfileValues: ProfileFormValues = {
  headline: "",
  bio: "",
  location: "",

  skills: [],
  interests: [],

  education: [],
  experience: [],
  careerGoals: [],

  linkedinUrl: "",
  githubUrl: "",
  portfolioUrl: "",

  isPublic: true,
}

export function profileToFormValues(profile?: IProfile | null): ProfileFormValues {
  if (!profile) {
    return emptyProfileValues;
  }

  return {
    headline: profile.headline ?? "",
    bio: profile.bio ?? "",
    location: profile.location ?? "",

    skills: profile.skills ?? [],
    interests: profile.interests ?? [],

    education: (profile.education ?? []).map((education) => ({
      institution: education.institution ?? "",
      degree: education.degree ?? "",
      fieldOfStudy: education.fieldOfStudy ?? "",
      startYear: education.startYear,
      endYear: education.endYear,
      grade: education.grade ?? "",
      description: education.description ?? "",
    })),

    experience: (profile.experience ?? []).map((experience) => ({
      company: experience.company ?? "",
      title: experience.title ?? "",
      startDate: experience.startDate
        ? new Date(experience.startDate).toISOString().slice(0, 10)
        : "",
      endDate: experience.endDate
        ? new Date(experience.endDate).toISOString().slice(0, 10)
        : "",
      currentlyWorking: experience.currentlyWorking ?? false,
      description: experience.description ?? "",
      employmentType: experience.employmentType ?? "",
      location: experience.location ?? "",
      skills: experience.skills ?? [],
    })),

    //     careerGoals: (profile.careerGoals ?? []).map((goal) => ({
    //   targetRole: goal.targetRole ?? "",
    //   description: goal.description ?? "",
    //   preferredLocations: (goal.preferredLocations ?? []).join(", "),
    //   preferredIndustries: (goal.preferredIndustries ?? []).join(", "),
    // })),

    careerGoals: (profile.careerGoals ?? []).map((goal) => ({
      targetRole: goal.targetRole ?? "",
      description: goal.description ?? "",
      preferredLocations: (goal.preferredLocations ?? []).join(", "),
      preferredIndustries: (goal.preferredIndustries ?? []).join(", "),
    })),

    linkedinUrl: profile.linkedinUrl ?? "",
    githubUrl: profile.githubUrl ?? "",
    portfolioUrl: profile.portfolioUrl ?? "",

    isPublic: profile.isPublic ?? true,
  }
}