
import React from 'react';
import { useFormContext, useFieldArray, Controller } from 'react-hook-form';
import ProfileSection from '../ProfileSection';
import { ProfileFormValues } from '../../schemas/profile.schema'
import { Field, FieldContent, FieldError, FieldLabel } from '@/components/ui/field'
import CustomInput from '@/components/ui/CustomInput';
import CustomTextarea from '@/components/ui/CustomTextarea';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';



const ExperienceForm: React.FC = () => {
  const {
    control,
    register,
    watch,
  } = useFormContext<ProfileFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  return (
    <ProfileSection title="Work experience">
      <div className="space-y-6">
        {fields.map((field, index) => {
          const currentlyWorking = watch(`experience.${index}.currentlyWorking`)
          return (
            <div key={field.id}
              className="rounded-lg border p-4">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-medium">
                  Experience {index + 1}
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
                  <FieldLabel htmlFor='title'>
                    Job title
                  </FieldLabel>
                  <CustomInput
                    {...register(`experience.${index}.title`)}
                    inputId='title'
                    autoComplete=''
                    placeholder="Frontend Developer"
                    type='text'
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor='company'>
                    Company
                  </FieldLabel>
                  <CustomInput
                    {...register(`experience.${index}.company`)}
                    inputId='company'
                    autoComplete=''
                    placeholder="company name"
                    type='text'
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor='employmentType'>
                    Employment type
                  </FieldLabel>
                  <Select>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectGroup>
                        <SelectItem value="">Select employment type</SelectItem>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                        <SelectItem value="Placement">Placement</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Freelance">Freelance</SelectItem>
                        <SelectItem value="Volunteering">Volunteering</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor='location'>
                    Location
                  </FieldLabel>
                  <CustomInput
                    {...register(`experience.${index}.location`)}
                    inputId='location'
                    autoComplete=''
                    placeholder="London, UK / Remote"
                    type='text'
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor='startDate'>
                    Start date
                  </FieldLabel>
                  <CustomInput
                    {...register(`experience.${index}.startDate`)}
                    inputId='startDate'
                    autoComplete=''
                    placeholder=""
                    type='date'
                  />
                </Field>
                {!currentlyWorking && (
                  <Field>
                    <FieldLabel htmlFor='endDate'>
                      End date
                    </FieldLabel>
                    <CustomInput
                      {...register(`experience.${index}.endDate`)}
                      inputId='endDate'
                      autoComplete=''
                      placeholder=""
                      type='date'
                    />
                  </Field>
                )}
                <div className="sm:col-span-2">
                  <Field orientation="horizontal">
                    <Controller
                      name={`experience.${index}.currentlyWorking`}
                      control={control}
                      render={({ field }) => {
                        const checkboxId = `currentlyWorking-${index}`;
                        return (
                          <div className="flex items-center gap-2">
                            <Checkbox
                              id={checkboxId}
                              checked={field.value}
                              onCheckedChange={(checked) => field.onChange(checked === true)}
                              className="text-white border-border"
                            />
                            <FieldLabel htmlFor={checkboxId} className="cursor-pointer">
                              I currently work here
                            </FieldLabel>
                          </div>
                        )
                      }}
                    />
                  </Field>
                </div>
                <Field className='col-span-2'>
                  <FieldLabel htmlFor='description'>
                    Description
                  </FieldLabel>
                  <CustomTextarea
                    {...register(`experience.${index}.description`)}
                    inputId='description'
                    autoComplete=''
                    placeholder="Describe your responsibilities, achievements and contributions..."
                  />
                </Field>
              </div>
            </div>
          )
        })}

        <button
          type="button"
          onClick={() =>
            append({
              company: "",
              title: "",
              startDate: "",
              endDate: "",
              currentlyWorking: false,
              description: "",
              employmentType: "",
              location: "",
              skills: [],
            })
          }
          className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition hover:bg-accent"
        >
          + Add experience
        </button>
      </div>
    </ProfileSection>
  )
}

export default ExperienceForm