import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'gray';
}

export function Badge({ className, variant = 'primary', ...props }: BadgeProps) {
  const variants = {
    primary: "bg-primary-50 text-primary-700 border border-primary-100",
    secondary: "bg-secondary-50 text-secondary-700 border border-secondary-100",
    success: "bg-success-50 text-success-600 border border-success-100",
    warning: "bg-warning-50 text-warning-600 border border-warning-100",
    danger: "bg-danger-50 text-danger-600 border border-danger-100",
    gray: "bg-slate-50 text-slate-600 border border-slate-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  
  if (['completed', 'active', 'paid', 'dispensed', 'ready', 'confirmed'].includes(normalized)) {
    return <Badge variant="success">{status}</Badge>;
  }
  if (['pending', 'waiting', 'processing', 'scheduled'].includes(normalized)) {
    return <Badge variant="warning">{status}</Badge>;
  }
  if (['cancelled', 'rejected', 'failed', 'out of stock', 'expired'].includes(normalized)) {
    return <Badge variant="danger">{status}</Badge>;
  }
  if (['booked', 'in consultation', 'sample collected'].includes(normalized)) {
    return <Badge variant="primary">{status}</Badge>;
  }
  
  return <Badge variant="gray">{status}</Badge>;
}
