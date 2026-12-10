type Props = {
  aspectRatio: number
  imageOnly?: boolean
}

export default function PrintImageSkeleton({
  aspectRatio,
  imageOnly = false,
}: Props) {
  return (
    <div className="bg-surface rounded-md overflow-hidden shadow-md shadow-surface/25">
      <div className="w-full relative rounded-md" style={{ aspectRatio }}>
        {/* Category + number */}
        {!imageOnly && (
          <div className="flex items-center justify-between px-2 py-2">
            <div className="w-12 h-3 rounded bg-foreground/10 animate-pulse" />
            <div className="w-6 h-3 rounded bg-foreground/10 animate-pulse" />
          </div>
        )}

        {/* Image */}
        <div className="w-full h-full rounded-md bg-foreground/10 animate-pulse" />
      </div>

      {/* Names */}
      {!imageOnly && (
        <div className="flex flex-col gap-2 px-2 py-2">
          <div className="w-20 h-3 rounded bg-foreground/10 animate-pulse" />
        </div>
      )}
    </div>
  )
}
