import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading = false, icon, children, disabled, ...props }, ref) => {
    const baseStyles = 'font-heading font-semibold rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95';
    
    const variantStyles = {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-md disabled:bg-slate-300 disabled:shadow-none',
      secondary: 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 shadow-sm disabled:bg-slate-50 disabled:border-slate-100',
      ghost: 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 disabled:text-slate-300',
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`}
        {...props}
      >
        {isLoading ? <span className="animate-spin">⚙</span> : icon}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
