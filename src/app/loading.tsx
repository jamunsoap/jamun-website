export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[var(--silk-cream-canvas)] w-full">
      <div className="w-10 h-10 rounded-full border-2 border-[var(--jamun-royal)] border-t-[var(--jamun-berry)] animate-spin mb-4 shadow-sm" />
      <p className="text-[10px] tracking-[0.25em] uppercase font-bold text-[var(--muted-slate-purple)] animate-pulse">
        Loading
      </p>
    </div>
  );
}
