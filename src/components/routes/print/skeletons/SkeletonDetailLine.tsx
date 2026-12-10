export default function SkeletonDetailLine({
  className = "",
}: {
  className?: string
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="w-6 h-6 rounded bg-foreground/10 shrink-0" />
      <div className="flex-1 flex items-center justify-between gap-4">
        <div className="w-24 h-3 rounded bg-foreground/10" />
        <div className="w-28 h-3 rounded bg-foreground/10" />
      </div>
    </div>
  )
}
