import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'default', size = 'md', className = '', children, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variantClass =
      variant === 'outline'
        ? 'border border-current bg-transparent'
        : variant === 'ghost'
        ? 'bg-transparent'
        : 'bg-black text-white';

    const sizeClass = size === 'sm' ? 'px-2.5 py-1.5 text-sm' : size === 'lg' ? 'px-6 py-3 text-lg' : 'px-4 py-2 text-base';

    return (
      <button ref={ref} className={`${base} ${variantClass} ${sizeClass} ${className}`} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export default Button;
