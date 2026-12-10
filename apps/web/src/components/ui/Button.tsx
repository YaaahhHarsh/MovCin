import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/utilities/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#E50914] text-white hover:bg-[#C10712] active:bg-[#A5060F] border border-transparent',
  secondary:
    'bg-white text-[#08080A] hover:bg-zinc-200 active:bg-zinc-300 border border-transparent',
  outline:
    'bg-[#111115]/90 text-[#F4F4F5] hover:bg-[#18181D] border border-white/15 hover:border-white/30',
  ghost:
    'bg-transparent text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/6 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs font-medium gap-1.5',
  md: 'h-10 px-4 text-sm font-medium gap-2',
  lg: 'h-11 px-6 text-sm font-semibold gap-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center rounded-[4px] transition-colors duration-150 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
