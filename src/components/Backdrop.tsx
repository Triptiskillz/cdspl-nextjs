/** Decorative animated blobs + grid. Parent needs `relative overflow-hidden isolate`. */
export function Backdrop({ dark = false }: { dark?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className={`grid-pattern ${dark ? "opacity-30" : ""}`} />
      <div className={`blob -top-24 -left-24 size-96 ${dark ? "bg-primary-600/40" : "bg-primary-300/40"}`} />
      <div
        className={`blob top-1/3 -right-32 size-[28rem] ${dark ? "bg-primary-800/50" : "bg-orange-200/40"}`}
        style={{ animationDelay: "-6s", animationDuration: "22s" }}
      />
      <div
        className={`blob -bottom-32 left-1/3 size-80 ${dark ? "bg-rose-500/20" : "bg-primary-200/50"}`}
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}
