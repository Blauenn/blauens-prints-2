type Props = {
  count?: number
}

export default function SkeletonImageKeywords({ count = 8 }: Props) {
  const skeletons = Array.from({ length: count }, (_, index) => index)

  return (
    <div className="bg-surface text-foreground rounded-md shadow-md p-5 animate-pulse">
      {/* Header */}
      <div className="flex items-center gap-3 font-semibold opacity-50 mb-4">
        <div className="w-5 h-5 rounded bg-foreground/10" />
        <div className="w-20 h-3 rounded bg-foreground/10" />
      </div>

      {/* Keywords */}
      <div className="flex flex-wrap gap-2">
        {skeletons.map((item) => (
          <div
            key={item}
            className="h-7 rounded-md bg-foreground/10"
            style={{ width: `${48 + ((item * 17) % 45)}px` }}
          />
        ))}
      </div>
    </div>
  )
}
