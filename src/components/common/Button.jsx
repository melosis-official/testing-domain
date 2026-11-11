import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-[#C5A46D] text-[#09090B] hover:bg-[#B39058] shadow-sm hover:shadow-md',
  dark: 'bg-[#111827] text-white hover:bg-[#09090B] shadow-sm hover:shadow-md',
  outline:
    'border border-[#C5A46D] text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#09090B]',
  'outline-dark':
    'border border-gray-300 text-gray-800 bg-white hover:border-[#111827] hover:bg-gray-50',
  ghost: 'text-gray-700 hover:bg-gray-100',
  danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-wide transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

