
import React from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import ProfileSection from '../ProfileSection';
import { ProfileFormValues } from '../../schemas/profile.schema';
import { Field, FieldLabel } from '@/components/ui/field';
import CustomInput from '@/components/ui/CustomInput';
import CustomTextarea from '@/components/ui/CustomTextarea';

const CareerGoalsForm: React.FC = () => {

  const { control, register } =
    useFormContext<ProfileFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "careerGoals",
  });

  return (
    <ProfileSection title="Career goals">
      <div className="space-y-6">
        {fields.map((field, index) => (
          <div key={field.id}
            className="rounded-lg border p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-medium">
                Career goal {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => remove(index)}
                className="text-sm text-destructive hover:underline"
              >
                Remove
              </button>
            </div>

            <div className="space-y-4">
              <Field>
                <FieldLabel htmlFor='targetRole'>
                  Target role
                </FieldLabel>
                <CustomInput
                  {...register(`careerGoals.${index}.targetRole`)}
                  inputId='targetRole'
                  autoComplete='off'
                  placeholder="Frontend Engineer"
                  type='text'
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='description'>
                  Description
                </FieldLabel>
                <CustomTextarea
                  {...register(`careerGoals.${index}.description`)}
                  inputId='description'
                  autoComplete=''
                  placeholder="What are you hoping to achieve in your career?"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='preferredLocations'>
                  Preferred locations
                </FieldLabel>
                <CustomInput
                  {...register(
                    `careerGoals.${index}.preferredLocations`,
                    {
                      setValueAs: (value) =>
                        typeof value === "string"
                          ? value
                            .split(",")
                            .map((item: string) => item.trim())
                            .filter(Boolean)
                          : value,
                    }
                  )}
                  inputId='preferredLocations'
                  autoComplete='off'
                  placeholder="London, Manchester, Remote"
                  type='text'
                />
              </Field>

              <Field>
                <FieldLabel htmlFor='preferredIndustries'>
                  Preferred industries
                </FieldLabel>
                <CustomInput
                  {...register(
                    `careerGoals.${index}.preferredIndustries`,
                    {
                      setValueAs: (value) =>
                        typeof value === "string"
                          ? value
                            .split(",")
                            .map((item: string) => item.trim())
                            .filter(Boolean)
                          : value,
                    }
                  )}
                  inputId='preferredIndustries'
                  autoComplete='off'
                  placeholder="Technology, Finance, Healthcare"
                  type='text'
                />
              </Field>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            append({
              targetRole: "",
              description: "",
              preferredLocations: [],
              preferredIndustries: [],
            })
          }
          className="inline-flex rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          + Add career goal
        </button>
      </div>
    </ProfileSection>
  )
}

export default CareerGoalsForm