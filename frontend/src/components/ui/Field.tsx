import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type FieldShellProps = {
  id: string;
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

const controlClass = (hasError: boolean) =>
  cn(
    'w-full rounded-lg border bg-white px-3 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500',
    hasError ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-brand-600 focus:ring-brand-100',
  );

const FieldShell = ({ id, label, error, hint, required, className, children }: FieldShellProps) => (
  <div className={cn('space-y-1.5', className)}>
    {label && (
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
    )}
    {children}
    {error ? (
      <p id={`${id}-error`} role="alert" className="text-xs font-medium text-red-600">
        {error}
      </p>
    ) : (
      hint && <p className="text-xs text-slate-500">{hint}</p>
    )}
  </div>
);

type SharedProps = { label?: string; error?: string; hint?: string; wrapperClassName?: string };

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & SharedProps & { leftIcon?: ReactNode }>(
  ({ label, error, hint, wrapperClassName, className, id, required, leftIcon, ...props }, ref) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    return (
      <FieldShell id={fieldId} label={label} error={error} hint={hint} required={required} className={wrapperClassName}>
        <div className="relative">
          {leftIcon && <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">{leftIcon}</span>}
          <input
            ref={ref}
            id={fieldId}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            className={cn(controlClass(Boolean(error)), 'h-10', leftIcon && 'pl-9', className)}
            {...props}
          />
        </div>
      </FieldShell>
    );
  },
);
Input.displayName = 'Input';

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & SharedProps>(
  ({ label, error, hint, wrapperClassName, className, id, required, children, ...props }, ref) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    return (
      <FieldShell id={fieldId} label={label} error={error} hint={hint} required={required} className={wrapperClassName}>
        <select ref={ref} id={fieldId} aria-invalid={Boolean(error)} className={cn(controlClass(Boolean(error)), 'h-10 pr-8', className)} {...props}>
          {children}
        </select>
      </FieldShell>
    );
  },
);
Select.displayName = 'Select';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & SharedProps>(
  ({ label, error, hint, wrapperClassName, className, id, required, rows = 3, ...props }, ref) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    return (
      <FieldShell id={fieldId} label={label} error={error} hint={hint} required={required} className={wrapperClassName}>
        <textarea ref={ref} id={fieldId} rows={rows} aria-invalid={Boolean(error)} className={cn(controlClass(Boolean(error)), 'py-2', className)} {...props} />
      </FieldShell>
    );
  },
);
Textarea.displayName = 'Textarea';
