export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-sans text-2xl font-black tracking-tight text-paper ${className}`}
    >
      Pixel<span className="text-accent">.</span>
    </span>
  );
}
