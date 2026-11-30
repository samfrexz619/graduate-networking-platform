"use client";

import React, { useState } from "react";
import { cn } from "cn";
import { Textarea } from "./textarea";

interface CustomTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  placeholder: string;
  ref?: React.Ref<HTMLTextAreaElement>;
  error?: boolean;
  inputId: string;
}

const CustomTextarea: React.FC<CustomTextareaProps> = ({
  ref,
  error,
  inputId,
  className,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Textarea
      {...props}
      ref={ref}
      id={inputId}
      aria-invalid={error || props["aria-invalid"]}
      className={cn(
        "min-h-32 resize-y rounded-lg transition-colors",
        error
          ? "border-error focus-visible:border-error focus-visible:ring-0"
          : isFocused
            ? "border-primary focus-visible:border-primary focus-visible:ring-0"
            : "border-border",
        className
      )}
      onFocus={(event) => {
        setIsFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setIsFocused(false);
        onBlur?.(event);
      }}
    />
  );
};

export default CustomTextarea;