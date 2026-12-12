export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2 text-[22px] font-bold tracking-tight ${light ? "text-white" : "text-navy"}`}>
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path d="M4 3h13a12 12 0 0 1 0 24h-6l-7 4V3z" fill="#93dcfd" />
        <path d="M11 15h12m-5-5 5 5-5 5" stroke="#00359e" strokeWidth="3" fill="none" />
      </svg>
      AfterCall
    </span>
  );
}
