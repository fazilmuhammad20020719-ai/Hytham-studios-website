import useCountUp from '../../hooks/useCountUp';

export default function Counter({ value, suffix = '', className = '' }) {
  const [ref, n] = useCountUp(value);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {n}
      {suffix && <span className="text-lime">{suffix}</span>}
    </span>
  );
}
