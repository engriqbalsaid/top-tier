export function Caret({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 6" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}
