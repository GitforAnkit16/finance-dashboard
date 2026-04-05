'use client';

import { cn } from '@/lib/utils';

export default function Card({
  children,
  className = '',
  hover = true,
  padding = 'md',
  header,
  headerAction,
  ...props
}) {
  const paddingMap = {
    none: '',
    sm: 'p-4',
    md: 'p-5 lg:p-6',
    lg: 'p-6 lg:p-8',
  };

  return (
    <div
      className={cn(
        hover ? 'glass-card' : 'glass-card-static',
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {header && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
            {header}
          </h3>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
