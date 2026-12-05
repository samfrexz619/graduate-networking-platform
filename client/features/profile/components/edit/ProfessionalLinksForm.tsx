
"use client";

import { useFormContext } from "react-hook-form";

import type { ProfileFormValues } from "../../schemas/profile.schema";
import ProfileSection from "../ProfileSection";
import { Field, FieldLabel } from "@/components/ui/field";
import CustomInput from "@/components/ui/CustomInput";


const ProfessionalLinksForm = () => {
  const { register } = useFormContext<ProfileFormValues>();

  return (
    <ProfileSection title="Professional links">
      <div className="space-y-4">
        <Field>
          <FieldLabel htmlFor='linkedinUrl'>
            LinkedIn
          </FieldLabel>
          <CustomInput
            {...register(`linkedinUrl`)}
            inputId='linkedinUrl'
            autoComplete='off'
            placeholder="https://linkedin.com/in/your-profile"
            type='url'
          />
        </Field>
        <Field>
          <FieldLabel htmlFor='githubUrl'>
            GitHub
          </FieldLabel>
          <CustomInput
            {...register(`githubUrl`)}
            inputId='githubUrl'
            autoComplete='off'
            placeholder="https://github.com/your-profile"
            type='url'
          />
        </Field>
        <Field>
          <FieldLabel htmlFor='portfolioUrl'>
            Portfolio
          </FieldLabel>
          <CustomInput
            {...register(`portfolioUrl`)}
            inputId='portfolioUrl'
            autoComplete='off'
            placeholder="https://your-portfolio.com"
            type='url'
          />
        </Field>
      </div>
    </ProfileSection>

  )
}

export default ProfessionalLinksForm