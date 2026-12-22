import React from 'react';

type ButtonVariant = 'default' | 'outline' | 'ghost' | 'secondary';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

export function Button({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  asChild = false,
  type = 'button',
  disabled = false,
  ...props
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-50 disabled:pointer-events-none active:scale-95';

  const variantClasses: Record<ButtonVariant, string> = {
    default: 'bg-[var(--accent)] text-[var(--bg)] hover:brightness-110 shadow-sm hover:shadow-md',
    outline:
      'border border-[var(--card-border)] bg-transparent text-[var(--text)] hover:bg-[var(--card-bg)] shadow-sm hover:shadow-md',
    ghost: 'text-[var(--text)] hover:bg-[var(--bg-soft)]',
    secondary: 'bg-[var(--bg-soft)] text-[var(--text)] shadow-sm hover:shadow-md',
  };

  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 text-sm rounded-lg',
    lg: 'px-6 py-3 text-base rounded-lg',
    icon: 'p-2 rounded-lg',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<React.HTMLAttributes<HTMLElement>>;

    return React.cloneElement(child, {
      ...(props as React.HTMLAttributes<HTMLElement>),
      className: `${classes} ${child.props.className ?? ''}`.trim(),
    });
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
