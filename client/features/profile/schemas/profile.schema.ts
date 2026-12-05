import z from "zod";

const educationSchema = z.object({
  institution: z.string().min(1, "Institution is required"),
  degree: z.string().min(1, "Degree is required"),
  fieldOfStudy: z.string().min(1, "Field of study is required"),
  startYear: z.coerce.number().min(1900, "Enter a valid year"),
  endYear: z.coerce.number().optional(),
  grade: z.string().optional(),
  description: z.string().optional(),
});

const experienceSchema = z.object({
  company: z.string().min(1, "Company is required"),
  title: z.string().min(1, "Job title is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  currentlyWorking: z.boolean(),
  description: z.string().optional(),
  employmentType: z.string().optional(),
  location: z.string().optional(),
  skills: z.array(z.string()),
});

// const careerGoalSchema = z.object({
//   targetRole: z.string().min(1, "Target role is required"),
//   description: z.string().optional(),
//   preferredLocations: z.preprocess(
//     (value) =>
//       typeof value === "string"
//         ? value.split(",").map((item) => item.trim()).filter(Boolean)
//         : value,
//     z.array(z.string())
//   ),
//   preferredIndustries: z.preprocess(
//     (value) =>
//       typeof value === "string"
//         ? value.split(",").map((item) => item.trim()).filter(Boolean)
//         : value,
//     z.array(z.string())
//   ),
// });


const careerGoalSchema = z.object({
  targetRole: z.string().min(1, "Target role is required"),
  description: z.string().optional(),
  preferredLocations: z.string(),
  preferredIndustries: z.string(),
});

export const profileSchema = z.object({
  headline: z.string().max(120, "Headline cannot exceed 120 characters"),
  bio: z.string().max(2000, "About section cannot exceed 2000 characters"),
  location: z.string(),

  skills: z.array(z.string()),
  interests: z.array(z.string()),

  education: z.array(educationSchema),
  experience: z.array(experienceSchema),
  careerGoals: z.array(careerGoalSchema),

  linkedinUrl: z.string(),
  githubUrl: z.string(),
  portfolioUrl: z.string(),

  isPublic: z.boolean(),
});

// export type ProfileFormValues = z.infer<typeof profileSchema>;
// profile.schema.ts
export type ProfileFormInput = z.input<typeof profileSchema>;
export type ProfileFormValues = z.output<typeof profileSchema>;