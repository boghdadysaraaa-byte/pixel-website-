export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-heading text-2xl font-black tracking-tight text-ink ${className}`}
    >
      روضة<span className="text-primary">.</span>
    </span>
  );
}
