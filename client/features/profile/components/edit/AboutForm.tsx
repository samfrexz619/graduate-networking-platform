import React from 'react';
import { useFormContext } from 'react-hook-form';
import ProfileSection from '../ProfileSection';
import { ProfileFormValues } from '../../schemas/profile.schema'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import CustomTextarea from '@/components/ui/CustomTextarea';





const AboutForm: React.FC = () => {

  const {
    register,
    watch,
    formState: { errors }
  } = useFormContext<ProfileFormValues>();

  const bio = watch("bio") ?? "";


  return (
    <ProfileSection title="About">
      <Field>
        <FieldLabel htmlFor='tellYourStory'>
          Tell your story
        </FieldLabel>
        <CustomTextarea
          {...register("bio")}
          inputId="bio"
          placeholder="Write a professional introduction..."
          rows={6}
          error={!!errors.bio}
          aria-invalid={!!errors.bio}
          aria-describedby={errors.bio ? "bio-error" : undefined}
        />
        {errors.bio && (
          <FieldError id="bio-error" className="text-error text-14">
            <small>{errors.bio.message}</small>
          </FieldError>
        )}
        <div className="flex justify-end">
          <span className="text-xs text-muted-foreground">
            {bio.length}/2000
          </span>
        </div>
      </Field>
    </ProfileSection>
  )
}

export default AboutForm