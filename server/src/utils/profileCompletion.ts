import type { IProfile } from "../types/profile.types.js";


export const calculateProfileCompletion = (profile: Partial<IProfile>): number => {

  let completion = 0;

  // basic info 15%
  if (profile.headline?.trim()) {
    completion += 7.5;
  }
  if (profile.location?.trim()) {
    completion += 7.5;
  }
  // about 15
  if (profile.bio?.trim()) {
    completion += 15;
  }

  // education 20%
  if (profile.education?.some(edu =>
    edu.institution?.trim() &&
    edu.degree?.trim() &&
    edu.fieldOfStudy?.trim() &&
    edu.startYear
  )) {
    completion += 20;
  }

  // Experience: 15%
  if (profile.experience?.length) {
    completion += 15;
  }

  // Skills: 15%
  if ((profile.skills?.length ?? 0) >= 3) {
    completion += 15;

  }

  // Career goals: 10%
  if (profile.careerGoals?.length) {
    completion += 10;

  }

  // Interests: 5%
  if ((profile.interests?.length ?? 0) >= 2) {
    completion += 5;

  }

  // Professional links: 5%
  if (
    profile.linkedinUrl?.trim() ||
    profile.githubUrl?.trim() ||
    profile.portfolioUrl?.trim()
  ) {
    completion += 5;
  }



  return Math.min(completion, 100);
}