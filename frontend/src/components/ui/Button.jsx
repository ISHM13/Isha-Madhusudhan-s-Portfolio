/**
 * Button.jsx
 * Props: variant ('primary'|'outline'|'ghost'), size ('sm'|'md'|'lg'), href, children
 */
const variants = {
  primary: 'bg-brand-accent text-brand-bg hover:opacity-90',
  outline: 'border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-bg',
  ghost:   'text-brand-muted hover:text-brand-text',
};
const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({ variant = 'primary', size = 'md', href, children, className = '', ...rest }) {
  const base = `inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) return <a href={href} className={base} {...rest}>{children}</a>;
  return <button className={base} {...rest}>{children}</button>;
}
