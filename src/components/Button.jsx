const Button = ({ variant = 'primary', children, className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300';
  const styles =
    variant === 'secondary'
      ? 'border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50'
      : 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700';

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
