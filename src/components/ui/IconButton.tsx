import React, { type ComponentProps } from 'react';

type IconButtonProps = ComponentProps<'button'> & {
  variant?: 'ghost' | 'danger' | 'primary';
  size?: 'sm' | 'md';
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = 'ghost', size = 'md', children, ...props }, ref) => {
    const baseStyle = 'inline-flex items-center justify-center rounded-full transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    const sizeStyles = {
      sm: 'p-1.5 text-base',
      md: 'p-2 text-lg',
    };

    const variantStyles = {
      ghost: 'text-gray-500 hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-300',
      danger: 'text-red-600 hover:bg-red-100 active:bg-red-200 focus:ring-red-500',
      primary: 'text-primary-600 hover:bg-primary-50 active:bg-primary-100 focus:ring-primary-300',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';