/**
 * Tag.jsx — small pill label
 * Props: label (string), variant ('default'|'accent')
 */
const variants = {
  default: 'bg-white/10 text-brand-muted',
  accent:  'bg-brand-accent/15 text-brand-accent',
};

export default function Tag({ label, variant = 'default' }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {label}
    </span>
  );
}
