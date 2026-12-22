"use client";

import React from 'react';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import CustomInput from "@/components/ui/CustomInput";
import CustomTextarea from "@/components/ui/CustomTextarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  opportunitySchema,
  type OpportunityFormValues,
  type OpportunityFormPayload,
} from "../schemas/opportunity.schema";

import { useMyOpportunities } from "../hooks/useOpportunities";
import { useCreateOpportunity } from "../hooks/useOpportunities";
import { useUpdateOpportunity } from "../hooks/useOpportunities";

import type { Opportunity } from "../types/opportunity.types";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';



interface OpportunityFormProps {
  mode: "create" | "edit";
  opportunityId?: string;
}

const defaultValues: OpportunityFormValues = {
  title: "",
  companyName: "",
  description: "",
  type: "graduate_job",
  industry: "",
  location: "",
  workMode: "onsite",
  requiredSkills: "",
  preferredSkills: "",
  experienceLevel: "Entry-level",
  salaryMinimum: "",
  salaryMaximum: "",
  applicationUrl: "",
  applicationDeadline: "",
  status: "draft",
};

function getFormValues(opportunity: Opportunity): OpportunityFormValues {
  return {
    title: opportunity.title,
    companyName: opportunity.companyName,
    description: opportunity.description,
    type: opportunity.type,
    industry: opportunity.industry,
    location: opportunity.location,
    workMode: opportunity.workMode,
    requiredSkills: opportunity.requiredSkills.join(", "),
    preferredSkills: opportunity.preferredSkills.join(", "),
    experienceLevel: opportunity.experienceLevel,
    salaryMinimum: opportunity.salary?.minimum?.toString() ?? "",
    salaryMaximum: opportunity.salary?.maximum?.toString() ?? "",
    applicationUrl: opportunity.applicationUrl,
    applicationDeadline: opportunity.applicationDeadline
      ? opportunity.applicationDeadline.slice(0, 10)
      : "",
    status: opportunity.status,
  }
}

const OpportunityForm: React.FC<OpportunityFormProps> = (props) => {
  const { mode, opportunityId } = props;

  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const {
    data: opportunitiesData,
    isLoading: opportunitiesLoading,
    isError: opportunitiesError,
  } = useMyOpportunities(mode === "edit");

  const createMutation = useCreateOpportunity();
  const updateMutation = useUpdateOpportunity();

  const opportunity = opportunitiesData?.data.find(
    (item) => item._id === opportunityId
  );

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<
    OpportunityFormValues,
    unknown,
    OpportunityFormPayload
  >({
    resolver: zodResolver(opportunitySchema),
    defaultValues,
  });

  useEffect(() => {
    if (mode === "edit" && opportunity) {
      reset(getFormValues(opportunity));
    }
  }, [mode, opportunity, reset]);

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const onSubmit = async (payload: OpportunityFormPayload) => {
    setSubmitError("");

    try {
      if (mode === "create") {
        await createMutation.mutateAsync(payload);
      } else {
        if (!opportunityId) {
          throw new Error("Opportunity ID is missing.");
        }

        await updateMutation.mutateAsync({
          opportunityId,
          payload,
        });
      }

      router.push("/opportunities/manage");
      router.refresh();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  if (mode === "edit" && opportunitiesLoading) {
    return (
      <p className="p-8 text-sm text-muted-foreground">
        Loading opportunity...
      </p>
    );
  }

  if (mode === "edit" && opportunitiesError) {
    return (
      <p className="p-8 text-sm text-error">
        Unable to load this opportunity. Please try again.
      </p>
    );
  }

  if (mode === "edit" && !opportunity) {
    return (
      <p className="p-8 text-sm text-muted-foreground">
        Opportunity not found or you don't have permission to edit it.
      </p>
    );
  }

  return (
    <section className="w-full max-w-200 space-y-6 p-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          {mode === "create" ? "Create opportunity" : "Edit opportunity"}
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Provide the details candidates need to understand this opportunity.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FieldGroup>
          <FieldSet>
            <FieldGroup className="space-y-4 rounded-xl border border-border bg-white p-5">
              <FieldDescription className=''>
                Basic information
              </FieldDescription>
              <Field>
                <FieldLabel htmlFor="title">Opportunity title</FieldLabel>
                <CustomInput
                  {...register("title")}
                  inputId="title"
                  type="text"
                  placeholder="e.g. Graduate Frontend Developer"
                  error={!!errors.title}
                />
                {errors.title && (
                  <FieldError id='title-error' className='text-error text-14'>
                    <small className='text-error'>{errors.title.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="companyName">Company Name</FieldLabel>
                <CustomInput
                  {...register("companyName")}
                  inputId="companyName"
                  type="text"
                  placeholder="Company name"
                  error={!!errors.companyName}
                />
                {errors.companyName && (
                  <FieldError id='companyName-error' className='text-error text-14'>
                    <small className='text-error'>{errors.companyName.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <CustomTextarea
                  {...register("description")}
                  inputId="description"
                  placeholder="Describe the opportunity, responsibilities and expectations..."
                  error={!!errors.description}
                />
                {errors.description && (
                  <FieldError id='description-error' className='text-error text-14'>
                    <small className='text-error'>{errors.description.message}</small>
                  </FieldError>
                )}
              </Field>
            </FieldGroup>

            {/* Opportunity classification */}
            <FieldGroup className="space-y-4 rounded-xl border border-border bg-white p-5">
              <FieldDescription className=''>
                Opportunity details
              </FieldDescription>
              <Field>
                <FieldLabel htmlFor="title">Opportunity type</FieldLabel>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select opportunity type" />
                      </SelectTrigger>

                      <SelectContent className="bg-white">
                        <SelectItem value="graduate_job">Graduate job</SelectItem>
                        <SelectItem value="internship">Internship</SelectItem>
                        <SelectItem value="graduate_scheme">Graduate scheme</SelectItem>
                        <SelectItem value="placement">Placement</SelectItem>
                        <SelectItem value="apprenticeship">Apprenticeship</SelectItem>
                        <SelectItem value="full_time">Full-time</SelectItem>
                        <SelectItem value="part_time">Part-time</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.type && (
                  <FieldError id='title-error' className='text-error text-14'>
                    <small className='text-error'>{errors.type.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="industry">Industry</FieldLabel>
                <CustomInput
                  {...register("industry")}
                  inputId="industry"
                  type="text"
                  placeholder="e.g. Technology"
                  error={!!errors.industry}
                />
                {errors.industry && (
                  <FieldError id='industry-error' className='text-error text-14'>
                    <small className='text-error'>{errors.industry.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="location">Location</FieldLabel>
                <CustomInput
                  {...register("location")}
                  inputId="location"
                  type="text"
                  placeholder="e.g. London, UK"
                  error={!!errors.location}
                />
                {errors.location && (
                  <FieldError id='location-error' className='text-error text-14'>
                    <small className='text-error'>{errors.location.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor='workMode'>Work mode</FieldLabel>
                <Controller
                  name="workMode"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select work mode" />
                      </SelectTrigger>

                      <SelectContent className="bg-white">
                        <SelectItem value="onsite">On-site</SelectItem>
                        <SelectItem value="remote">Remote</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="experienceLevel">Experience level</FieldLabel>
                <CustomInput
                  {...register("experienceLevel")}
                  inputId="experienceLevel"
                  type="text"
                  placeholder="e.g. Entry-level"
                  error={!!errors.experienceLevel}
                />
                {errors.experienceLevel && (
                  <FieldError id='experienceLevel-error' className='text-error text-14'>
                    <small className='text-error'>{errors.experienceLevel.message}</small>
                  </FieldError>
                )}
              </Field>
            </FieldGroup>

            {/* skills */}
            <FieldGroup className="space-y-4 rounded-xl border border-border bg-white p-5">
              <FieldDescription className='font-semibold'>
                Skills and requirements
              </FieldDescription>
              <Field>
                <FieldLabel htmlFor="requiredSkills">Required skills</FieldLabel>
                <CustomInput
                  {...register("requiredSkills")}
                  inputId="requiredSkills"
                  type="text"
                  placeholder="React, TypeScript, JavaScript"
                />
                <p className="text-xs text-muted-foreground">
                  Separate skills using commas.
                </p>
                {errors.requiredSkills && (
                  <FieldError id='requiredSkills-error' className='text-error text-14'>
                    <small className='text-error'>{errors.requiredSkills.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="preferredSkills">Preferred skills</FieldLabel>
                <CustomInput
                  {...register("preferredSkills")}
                  inputId="preferredSkills"
                  type="text"
                  placeholder="Next.js, Tailwind CSS"
                />

                <p className="text-xs text-muted-foreground">
                  Separate skills using commas.
                </p>
                {errors.preferredSkills && (
                  <FieldError id='preferredSkills-error' className='text-error text-14'>
                    <small className='text-error'>{errors.preferredSkills.message}</small>
                  </FieldError>
                )}
              </Field>
            </FieldGroup>

            {/* salary and expectation */}
            <FieldGroup className="space-y-4 rounded-xl border border-border bg-white p-5">
              <FieldDescription className='font-semibold'>
                Salary and application
              </FieldDescription>
              <Field>
                <FieldLabel htmlFor="salaryMinimum">Minimum salary (£)</FieldLabel>
                <CustomInput
                  {...register("salaryMinimum")}
                  inputId="salaryMinimum"
                  type="number"
                  placeholder="28000"
                  error={!!errors.salaryMinimum}
                />
                {errors.salaryMinimum && (
                  <FieldError id='salaryMinimum-error' className='text-error text-14'>
                    <small className='text-error'>{errors.salaryMinimum.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="salaryMaximum">Maximum salary (£)</FieldLabel>
                <CustomInput
                  {...register("salaryMaximum")}
                  inputId="salaryMaximum"
                  type="number"
                  placeholder="35000"
                  error={!!errors.salaryMaximum}
                />
                {errors.salaryMaximum && (
                  <FieldError id='salaryMaximum-error' className='text-error text-14'>
                    <small className='text-error'>{errors.salaryMaximum.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="applicationUrl">Application URL</FieldLabel>
                <CustomInput
                  {...register("applicationUrl")}
                  inputId="applicationUrl"
                  type="url"
                  placeholder="https://example.com/apply"
                  error={!!errors.applicationUrl}
                />
                {errors.applicationUrl && (
                  <FieldError id='applicationUrl-error' className='text-error text-14'>
                    <small className='text-error'>{errors.applicationUrl.message}</small>
                  </FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="applicationDeadline">Application deadline</FieldLabel>
                <CustomInput
                  {...register("applicationDeadline")}
                  inputId="applicationDeadline"
                  type="date"
                  placeholder="Application deadline"
                  error={!!errors.applicationDeadline}
                />
                {errors.applicationDeadline && (
                  <FieldError id='applicationDeadline-error' className='text-error text-14'>
                    <small className='text-error'>{errors.applicationDeadline.message}</small>
                  </FieldError>
                )}
              </Field>
            </FieldGroup>

            {/* Publication status */}
            <FieldGroup className="space-y-4 rounded-xl border border-border bg-white p-5">
              <FieldDescription className='font-semibold'>
                Publication status
              </FieldDescription>
              <Field>
                <FieldLabel htmlFor="applicationDeadline">Application deadline</FieldLabel>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select publication status" />
                      </SelectTrigger>

                      <SelectContent className="bg-white">
                        <SelectItem value="draft">Save as draft</SelectItem>
                        <SelectItem value="published">Publish opportunity</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
            </FieldGroup>
            {submitError && (
              <p className="rounded-lg bg-error/10 p-3 text-sm text-error">
                {submitError}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => router.back()}
                className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {isSubmitting
                  ? "Saving..."
                  : mode === "create"
                    ? "Create opportunity"
                    : "Save changes"}
              </button>
            </div>
          </FieldSet>
        </FieldGroup>

      </form>
    </section>
  );
}

export default OpportunityForm;
