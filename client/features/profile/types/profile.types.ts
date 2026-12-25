interface IEducation {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: number;
  endYear?: number;
  grade?: string;
  description?: string;
}

interface IExperience {
  company: string;
  title: string;
  startDate: Date;
  endDate?: Date;
  currentlyWorking?: boolean;
  description?: string;
  employmentType?: string;
  location?: string;
  skills?: string[];
}

interface ICareerGoal {
  targetRole: string;
  description?: string;
  preferredLocations?: string[];
  preferredIndustries?: string[];
}

export interface IProfile {
  _id: string;
  userId: string;

  headline?: string;
  bio?: string;

  careerGoals?: ICareerGoal[];
  skills?: string[];
  interests?: string[];

  experience?: IExperience[];
  education?: IEducation[];

  location?: string;

  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;

  isPublic?: boolean;
  profilePicture?: string;
}

export interface ProfileResponse {
  success: boolean,
  message: string;
  data: IProfile;
}

export interface PublicProfileUser {
  userId: string;
  firstName: string;
  lastName: string;
  role: "student" | "graduate" | "mentor" | "recruiter";
}

// export interface PublicProfileResponse {
//   success: boolean;
//   data: {
//     user: PublicProfileUser;
//     profile: IProfile;
//   };
// }

export type PublicProfileConnectionStatus =
  | "none"
  | "outgoing_pending"
  | "incoming_pending"
  | "connected";

export interface PublicProfileResponse {
  success: boolean;
  data: {
    user: PublicProfileUser;
    profile: IProfile;
    connectionStatus: PublicProfileConnectionStatus;
    connectionId: string | null;
  };
}