
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import ProfileSection from '../ProfileSection'
import { ProfileFormValues } from '../../schemas/profile.schema';
import { Field, FieldLabel } from '@/components/ui/field';
import { Checkbox } from '@/components/ui/checkbox';

const ProfileVisibilityForm = () => {
  const { control } = useFormContext<ProfileFormValues>();

  return (
    <ProfileSection title="Profile visibility">
      <Field orientation="horizontal">
        <Controller
          name={`isPublic`}
          control={control}
          render={({ field }) => {
            const checkboxId = `isPublic`;
            return (
              <div className="flex items-center gap-2">
                <Checkbox
                  id={checkboxId}
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  className="text-white border-border"
                />
                <FieldLabel htmlFor={checkboxId} className="cursor-pointer block">
                  <span className="block"> Make my profile visible to other members</span>
                  <span className="text-sm leading-6 text-muted-foreground">
                    Allow other Orbit-Grad members to discover and view
                    your professional profile. Your email address
                    remains private.
                  </span>
                </FieldLabel>

              </div>
            )
          }}
        />
      </Field>
    </ProfileSection>
  )
}

export default ProfileVisibilityForm