import { cva, type VariantProps } from "class-variance-authority";
import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export const textFieldVariants = cva(
  "w-full rounded-control border bg-surface text-fg placeholder:text-fg-subtle transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "border-border-strong hover:border-primary",
        error: "border-danger bg-danger-soft text-danger-soft-fg",
      },
      size: {
        sm: "min-h-8 px-3 py-1.5 text-xs",
        md: "min-h-10 px-3.5 py-2 text-sm",
        lg: "min-h-11 px-4 py-2.5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof textFieldVariants> & {
    label: string;
    helperText?: string;
    errorMessage?: string;
  };

export function TextField({
  id,
  label,
  helperText,
  errorMessage,
  variant,
  size,
  className,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const feedbackId = `${inputId}-feedback`;
  const resolvedVariant = errorMessage ? "error" : variant;
  const feedback = errorMessage ?? helperText;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-fg">
        {label}
      </label>

      <input
        id={inputId}
        aria-invalid={Boolean(errorMessage) || undefined}
        aria-describedby={feedback ? feedbackId : undefined}
        className={cn(
          textFieldVariants({ variant: resolvedVariant, size }),
          className
        )}
        {...props}
      />

      {feedback ? (
        <p
          id={feedbackId}
          role={errorMessage ? "alert" : undefined}
          className={cn(
            "text-xs",
            errorMessage ? "text-danger-soft-fg" : "text-fg-muted"
          )}
        >
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
