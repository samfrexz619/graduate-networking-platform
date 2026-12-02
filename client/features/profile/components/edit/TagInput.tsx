"use client";
import React, { useState } from 'react';
import {
  useController,
  useFormContext,
} from "react-hook-form";

import type { ProfileFormValues } from "../../schemas/profile.schema";




interface TagInputProps {
  name: "skills" | "interests";
  placeholder: string;
}



const TagInput: React.FC<TagInputProps> = ({ name, placeholder }) => {

  const [input, setInput] = useState("");
  const { control } = useFormContext<ProfileFormValues>();

  const { field } = useController({
    control,
    name,
  });

  const values = field.value ?? [];

  function addTag() {
    const value = input.trim();

    if (!value) return;

    const exists = values.some(
      (item) => item.toLowerCase() === value.toLowerCase()
    );

    if (!exists) {
      field.onChange([...values, value]);
    }

    setInput("");
  }

  function removeTag(tag: string) {
    field.onChange(
      values.filter((item) => item !== tag)
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addTag();
            }
          }}
          placeholder={placeholder}
          className="flex h-10 flex-1 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
        <button
          type="button"
          onClick={addTag}
          className="rounded-md border px-3 text-sm font-medium hover:bg-accent"
        >
          Add
        </button>
      </div>

      {values.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {values.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm"
            >
              {tag}

              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove ${tag}`}
                className="text-muted-foreground hover:text-foreground"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default TagInput