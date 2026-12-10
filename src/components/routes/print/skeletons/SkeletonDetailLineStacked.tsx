type Props = {
  noContent?: boolean
}

export default function SkeletonDetailLineStacked({
  noContent = false,
}: Props) {
  return (
    <div className="animate-pulse">
      {/* Icon + label */}
      <div className="flex items-center gap-3 font-semibold mb-2 opacity-50">
        <div className="w-5 h-5 rounded bg-foreground/10" />
        <div className="w-28 h-3 rounded bg-foreground/10" />
      </div>

      {/* Content */}
      {!noContent && (
        <div className="opacity-90 flex flex-col gap-2">
          <div className="w-40 h-4 rounded bg-foreground/10" />
          <div className="w-28 h-3 rounded bg-foreground/10" />
        </div>
      )}
    </div>
  )
}
