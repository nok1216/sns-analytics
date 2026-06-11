import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={clsx('bg-white rounded-2xl border border-gray-100 shadow-sm', className)}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: CardProps) {
  return <div className={clsx('px-6 pt-6 pb-4', className)}>{children}</div>;
}

export function CardContent({ children, className }: CardProps) {
  return <div className={clsx('px-6 pb-6', className)}>{children}</div>;
}
