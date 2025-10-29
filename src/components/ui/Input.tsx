import React, { type ComponentProps } from 'react';

type InputProps = ComponentProps<'input'> & {
  label: string;
  error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, name, error, className, ...props }, ref) => {
    const inputId = id || name;
    const errorId = error ? `${inputId}-error` : undefined;

    return (
      <div className={`w-full ${className}`}>
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
        <input
          id={inputId}
          name={name}
          ref={ref}
          className={`block w-full px-4 py-2 border rounded-lg shadow-sm text-gray-800
            focus:outline-none focus:ring-2 transition-all duration-200 ease-in-out
            ${
            error
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 focus:ring-primary-500 focus:border-primary-500'
          }`}
          aria-invalid={!!error}
          aria-describedby={errorId}
          {...props}
        />
        {error && (
          <p id={errorId} className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';