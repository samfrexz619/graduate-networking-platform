"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import ProfileForm from './ProfileForm';
import { useProfile } from '../../hooks/queries/useProfile';
import { emptyProfileValues, profileToFormValues } from '../../utils/profileForm.utils';
import { useCreateProfile } from '../../hooks/mutations/useCreateProfile';
import { useUpdateProfile } from '../../hooks/mutations/useUpdateProfile';
import { ProfileFormValues } from '../../schemas/profile.schema';

const EditProfilePage: React.FC = () => {

  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const createProfileMutation = useCreateProfile();
  const updateProfileMutation = useUpdateProfile();

  const profileQuery = useProfile();
  const profile = profileQuery.data?.data ?? null;
  const hasExistingProfile = Boolean(profile?._id);
  const isCreating = !profile;
  console.log("Profile query data:", profileQuery.data);
  console.log("Profile:", profile);
  console.log("Is creating:", isCreating);

  const isSubmitting = createProfileMutation.isPending || updateProfileMutation.isPending;

  const defaultValues = profile
    ? profileToFormValues(profile)
    : emptyProfileValues;

  async function handleSubmit(values: ProfileFormValues) {
    console.log("Submitting profile...");
    console.log("Is creating:", isCreating);
    setSubmitError(null);
    const payload = {
      ...values,
      careerGoals: values.careerGoals.map(goal => ({
        ...goal,
        preferredLocations: goal.preferredLocations
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),

        preferredIndustries: goal.preferredIndustries
          .split(",")
          .map(item => item.trim())
          .filter(Boolean),
      })),

      experience: values.experience.map(experience => ({
        ...experience,
        startDate: new Date(experience.startDate),

        endDate: experience.endDate
          ? new Date(experience.endDate)
          : undefined,

      }))
    }

    try {
      if (hasExistingProfile) {

        await updateProfileMutation.mutateAsync(payload);
      } else {
        await createProfileMutation.mutateAsync(payload);
      }
      router.push("/profile");
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your profile."
      )
    }
  }

  if (profileQuery.isPending) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading profile...
        </p>
      </div>
    );
  }

  if (profileQuery.isError) {
    return (
      <div className="rounded-xl border p-6">
        <p className="text-sm text-destructive">
          {profileQuery.error.message}
        </p>
      </div>
    );
  }


  return (
    <section className='p-8 space-y-6'>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          {isCreating
            ? "Create your profile"
            : "Edit profile"}
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          {isCreating
            ? "Tell the Orbit-Grad community about yourself."
            : "Update your professional information."}
        </p>
      </div>
      <ProfileForm
        key={profile?._id ?? "new-profile"}
        defaultValues={defaultValues}
        isSubmitting={isSubmitting}
        submitError={submitError}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
      />
    </section>
  )
}

export default EditProfilePage