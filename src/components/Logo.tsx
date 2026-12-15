export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 text-[22px] font-bold tracking-tight ${light ? "text-white" : "text-navy"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={40} height={31} className="h-8 w-auto rounded-[3px]" />
      AfterCall
    </span>
  );
}
