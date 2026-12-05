"use client";
import React from 'react';
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ProfileFormInput, profileSchema, type ProfileFormValues } from "../../schemas/profile.schema";
import BasicInformationForm from './BasicInformationForm';
import { FieldGroup, FieldSet } from '@/components/ui/field';
import AboutForm from './AboutForm';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import SkillsForm from './SkillsForm';
import InterestsForm from './InterestsForm';
import CareerGoalsForm from './CareerGoalsForm';
import ProfessionalLinksForm from './ProfessionalLinksForm';
import ProfileVisibilityForm from './ProfileVisibilityForm';
import ProfileFormActions from './ProfileFormActions';



interface ProfileFormProps {
  defaultValues: ProfileFormValues;
  isSubmitting: boolean;
  submitError?: string | null;
  onSubmit: (values: ProfileFormValues) => Promise<void>;
  onCancel: () => void;
}


const ProfileForm: React.FC<ProfileFormProps> = (props) => {
  const {
    defaultValues,
    isSubmitting,
    submitError,
    onSubmit,
    onCancel,
  } = props;

  const methods = useForm<ProfileFormInput, unknown, ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  {
    submitError && (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
        <p className="text-sm text-destructive">
          {submitError}
        </p>
      </div>
    )
  }

  const onInvalid = (errors: unknown) => {
    console.log("Form validation errors:", errors);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit, onInvalid)} className="space-y-5">
        <FieldGroup>
          <FieldSet>

            <BasicInformationForm />
            <AboutForm />
            <EducationForm />
            <ExperienceForm />
            <SkillsForm />
            <InterestsForm />
            <CareerGoalsForm />
            <ProfessionalLinksForm />
            <ProfileVisibilityForm />

            <ProfileFormActions isSubmitting={isSubmitting} onCancel={onCancel} />
          </FieldSet>
        </FieldGroup>
      </form>
    </FormProvider>
  )
}

export default ProfileForm