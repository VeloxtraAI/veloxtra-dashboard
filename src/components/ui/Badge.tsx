import { cn } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';

interface BadgeProps {
  children: React.ReactNode;
  variant?: keyof typeof STATUS_COLORS;
  className?: string;
}

export default function Badge({ children, variant = 'active', className }: BadgeProps) {
  const colorClasses = STATUS_COLORS[variant] || STATUS_COLORS.active;

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        colorClasses,
        className
      )}
    >
      {children}
    </span>
  );
}
