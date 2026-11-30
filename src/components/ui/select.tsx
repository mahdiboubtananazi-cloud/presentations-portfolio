"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { FieldLabel } from "./field-label";
import { FieldError } from "./field-error";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, required, children, ...props }, ref) => {
    const errorId = id ? `${id}-error` : undefined;

    return (
      <div>
        {label && (
          <FieldLabel htmlFor={id} required={required}>
            {label}
          </FieldLabel>
        )}
        <select
          ref={ref}
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "w-full bg-white/5 border-2 border-white/20 p-3 text-white focus:border-white focus:outline-none transition-colors [&>option]:bg-neutral-950 [&>option]:text-white",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <FieldError id={errorId} message={error} />
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select };
