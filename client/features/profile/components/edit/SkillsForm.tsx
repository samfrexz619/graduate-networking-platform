
import React from 'react';
import ProfileSection from "../ProfileSection";
import TagInput from './TagInput';
import { useFormContext } from 'react-hook-form';
import { ProfileFormValues } from '../../schemas/profile.schema';


const SkillsForm = () => {
  const { watch } = useFormContext<ProfileFormValues>();
  const skills = watch("skills");


  return (
    <ProfileSection title="Skills">
      <TagInput name="skills"
        placeholder="Add a skill, e.g. React" />

      <p className="mt-3 text-xs text-muted-foreground">
        {skills.length} skill{skills.length === 1 ? "" : "s"} added
      </p>
    </ProfileSection>
  )
}

export default SkillsForm