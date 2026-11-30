"use client";
/*
ProfileForm.tsx
        ├── BasicInformationForm.tsx
        ├── AboutForm.tsx
        ├── EducationForm.tsx
        ├── ExperienceForm.tsx
        ├── SkillsForm.tsx
        ├── CareerGoalsForm.tsx
        ├── InterestsForm.tsx
        ├── ProfessionalLinksForm.tsx
        └── ProfileFormActions.tsx
*/

import React from 'react';
import BasicInformationForm from './BasicInformationForm'
import ProfileForm from './ProfileForm';
import AboutForm from './AboutForm';
import { useProfile } from '../../hooks/queries/useProfile';
import { emptyProfileValues, profileToFormValues } from '../../utils/profileForm.utils';

const EditProfilePage: React.FC = () => {

  const profileQuery = useProfile();
  const profile = profileQuery.data?.data ?? null;


  const defaultValues = profile
    ? profileToFormValues(profile)
    : emptyProfileValues;
  return (
    <section className='p-8'>
      <ProfileForm defaultValues={defaultValues} />
    </section>
  )
}

export default EditProfilePage