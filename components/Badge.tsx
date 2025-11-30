import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'discount' | 'new' | 'popular' | 'default';
  className?: string;
}

export default function Badge({
  children,
  variant = 'default',
  className = ''
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold';

  const variantStyles = {
    discount: 'bg-red-500 text-white',
    new: 'bg-green-500 text-white',
    popular: 'bg-secondary-500 text-white',
    default: 'bg-gray-200 text-gray-700',
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
