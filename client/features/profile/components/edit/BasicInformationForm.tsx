
import React from 'react';
import { useFormContext } from 'react-hook-form';
import ProfileSection from '../ProfileSection';
import { ProfileFormValues } from '../../schemas/profile.schema'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import CustomInput from '@/components/ui/CustomInput';




const BasicInformationForm: React.FC = () => {

  const {
    register,
    formState: { errors }
  } = useFormContext<ProfileFormValues>();

  return (
    <ProfileSection title="Basic information">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor='professionalHeadline'>
            Professional headline
          </FieldLabel>
          {/* <Textarea placeholder="e.g. MSc Software Engineering Student | Aspiring Frontend Engineer" /> */}
          <CustomInput
            {...register("headline")}
            inputId='professionalHeadline'
            autoComplete='organization'
            placeholder="e.g. MSc Software Engineering Student | Aspiring Frontend Engineer"
            type='text'
            error={!!errors.headline}
            aria-invalid={!!errors.headline}
            aria-describedby={errors.headline ? "headline-error" : undefined}
          />
          {errors.headline && (
            <FieldError id='headline-error' className='text-error text-14'>
              <small className='text-error'>{errors.headline.message}</small>
            </FieldError>
          )}
        </Field>
        <Field>
          <FieldLabel htmlFor='Location'>
            Location
          </FieldLabel>
          {/* <Textarea placeholder="e.g. MSc Software Engineering Student | Aspiring Frontend Engineer" /> */}
          <CustomInput
            {...register("location")}
            inputId='Location'
            autoComplete='country-name'
            placeholder="e.g. London, United Kingdom"
            type='text'
            error={!!errors.location}
            aria-invalid={!!errors.location}
            aria-describedby={errors.location ? "location-error" : undefined}
          />
          {errors.location && (
            <FieldError id='location-error' className='text-error text-14'>
              <small className='text-error'>{errors.location.message}</small>
            </FieldError>
          )}
        </Field>
      </div>
    </ProfileSection>
  )
}

export default BasicInformationForm