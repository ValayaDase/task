const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  icon
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed';

  const map = {
    primary:
      'bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/30 hover:from-sky-400 hover:to-cyan-300',
    secondary:
      'bg-slate-900/70 text-slate-100 border border-slate-700 hover:bg-slate-800',
    danger:
      'bg-gradient-to-r from-rose-500 to-red-500 text-white shadow-lg shadow-rose-500/30 hover:from-rose-400 hover:to-red-400',
    ghost:
      'bg-transparent text-slate-200 border border-slate-600/60 hover:bg-slate-900/60'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${map[variant]} ${className}`}
    >
      {icon && <span className="text-sm">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export default Button;
