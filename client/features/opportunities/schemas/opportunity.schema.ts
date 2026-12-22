
import { z } from "zod";

const opportunityTypes = [
  "graduate_job",
  "internship",
  "graduate_scheme",
  "placement",
  "apprenticeship",
  "full_time",
  "part_time",
] as const;

const workModes = ["onsite", "remote", "hybrid"] as const;

const opportunityStatuses = ["draft", "published", "closed"] as const;

const optionalSalary = z
  .string()
  .refine(
    (value) => value === "" || (
      Number.isFinite(Number(value)) && Number(value) >= 0
    ),
    "Enter a valid non-negative salary."
  );

export const opportunitySchema = z
  .object({
    title: z.string().trim().min(3, "Job title must contain at least 3 characters."),
    companyName: z.string().trim().min(2, "Company name is required."),
    description: z.string().trim().min(30, "Description must contain at least 30 characters."),
    type: z.enum(opportunityTypes),
    industry: z.string().trim().min(2, "Industry is required."),
    location: z.string().trim().min(2, "Location is required."),
    workMode: z.enum(workModes),
    requiredSkills: z.string(),
    preferredSkills: z.string(),
    experienceLevel: z.string().trim().min(2, "Experience level is required."),
    salaryMinimum: optionalSalary,
    salaryMaximum: optionalSalary,
    applicationUrl: z.url("Enter a valid application URL."),
    applicationDeadline: z.string(),
    status: z.enum(opportunityStatuses),
  })
  .superRefine((values, context) => {
    const minimum = values.salaryMinimum === ""
      ? undefined
      : Number(values.salaryMinimum);

    const maximum = values.salaryMaximum === ""
      ? undefined
      : Number(values.salaryMaximum);

    if (
      minimum !== undefined &&
      maximum !== undefined &&
      minimum > maximum
    ) {
      context.addIssue({
        code: "custom",
        path: ["salaryMaximum"],
        message: "Maximum salary must be greater than or equal to minimum salary.",
      });
    }

    if (values.applicationDeadline) {
      const deadline = new Date(values.applicationDeadline);

      if (Number.isNaN(deadline.getTime())) {
        context.addIssue({
          code: "custom",
          path: ["applicationDeadline"],
          message: "Enter a valid application deadline.",
        });
      }
    }
  })
  .transform((values) => {
    const minimum = values.salaryMinimum === ""
      ? undefined
      : Number(values.salaryMinimum);

    const maximum = values.salaryMaximum === ""
      ? undefined
      : Number(values.salaryMaximum);

    return {
      title: values.title,
      companyName: values.companyName,
      description: values.description,
      type: values.type,
      industry: values.industry,
      location: values.location,
      workMode: values.workMode,
      requiredSkills: values.requiredSkills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      preferredSkills: values.preferredSkills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      experienceLevel: values.experienceLevel,
      ...(minimum !== undefined || maximum !== undefined
        ? {
          salary: {
            ...(minimum !== undefined && { minimum }),
            ...(maximum !== undefined && { maximum }),
            currency: "GBP",
          },
        }
        : {}),
      applicationUrl: values.applicationUrl,
      ...(values.applicationDeadline && {
        applicationDeadline: new Date(
          values.applicationDeadline
        ).toISOString(),
      }),
      status: values.status,
    };
  });

export type OpportunityFormValues = z.input<typeof opportunitySchema>;

export type OpportunityFormPayload = z.output<typeof opportunitySchema>;
