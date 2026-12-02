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



interface ProfileFormProps {
  defaultValues: ProfileFormValues;
  isSubmitting: boolean;
  onSubmit: (values: ProfileFormValues) => Promise<void>;
  onCancel: () => void;
}


const ProfileForm: React.FC<ProfileFormProps> = (props) => {
  const {
    defaultValues,
    isSubmitting,
    onSubmit,
    onCancel,
  } = props;

  const methods = useForm<ProfileFormInput, unknown, ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  })
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-5">
        <FieldGroup>
          <FieldSet>

            <BasicInformationForm />
            <AboutForm />
            <EducationForm />
            <ExperienceForm />
            <SkillsForm />
            <InterestsForm />
          </FieldSet>
        </FieldGroup>
      </form>
    </FormProvider>
  )
}

export default ProfileForm