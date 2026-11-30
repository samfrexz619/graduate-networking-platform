import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import ProfileSection from '../ProfileSection';
import { ProfileFormValues } from '../../schemas/profile.schema'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import CustomInput from '@/components/ui/CustomInput';
import CustomTextarea from '@/components/ui/CustomTextarea';


const EducationForm: React.FC = () => {

  const {
    control,
    register,
  } = useFormContext<ProfileFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  return (
    <ProfileSection title="Education">
      <div className="space-y-6">
        {fields.map((field, index) => (
          <div key={field.id}
            className="rounded-lg border p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-medium">
                Education {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => remove(index)}
                className="text-sm text-destructive hover:underline"
              >
                Remove
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor='Institution'>
                  Institution
                </FieldLabel>
                <CustomInput
                  {...register(`education.${index}.institution`)}
                  inputId='Institution'
                  autoComplete=''
                  placeholder="University name"
                  type='text'

                />
              </Field>
              <Field>
                <FieldLabel htmlFor='Degree'>
                  Degree
                </FieldLabel>
                <CustomInput
                  {...register(`education.${index}.degree`)}
                  inputId='Degree'
                  autoComplete=''
                  placeholder="BSc, MSc, PhD..."
                  type='text'
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='fieldOfStudy'>
                  Field of study
                </FieldLabel>
                <CustomInput
                  {...register(`education.${index}.fieldOfStudy`)}
                  inputId='fieldOfStudy'
                  autoComplete=''
                  placeholder="Computer Science"
                  type='text'
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='grade'>
                  Grade
                </FieldLabel>
                <CustomInput
                  {...register(`education.${index}.grade`)}
                  inputId='grade'
                  autoComplete=''
                  placeholder="e.g. First Class, 2:1"
                  type='text'
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='startYear'>
                  Start year
                </FieldLabel>
                <CustomInput
                  {...register(`education.${index}.startYear`, { valueAsNumber: true })}
                  inputId='startYear'
                  autoComplete=''
                  placeholder="2023"
                  type='number'
                />
              </Field>
              <Field>
                <FieldLabel htmlFor='endYear'>
                  End year
                </FieldLabel>
                <CustomInput
                  {...register(`education.${index}.endYear`, { valueAsNumber: true })}
                  inputId='endYear'
                  autoComplete=''
                  placeholder="2023"
                  type='number'
                />
              </Field>
              <Field className='col-span-2'>
                <FieldLabel htmlFor='description'>
                  Description
                </FieldLabel>
                <CustomTextarea
                  {...register(`education.${index}.description`)}
                  inputId='description'
                  autoComplete=''
                  placeholder="Relevant details, achievements or dissertation..."
                />
              </Field>
            </div>
          </div>

        ))}
        <button
          type="button"
          onClick={() =>
            append({
              institution: "",
              degree: "",
              fieldOfStudy: "",
              startYear: new Date().getFullYear(),
              endYear: undefined,
              grade: "",
              description: "",
            })
          }
          className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition hover:bg-accent cursor-pointer"
        >
          + Add education
        </button>
      </div>
    </ProfileSection>
  )
}

export default EducationForm