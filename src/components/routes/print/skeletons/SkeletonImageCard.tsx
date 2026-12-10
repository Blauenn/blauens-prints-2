export default function SkeletonImageCard() {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full bg-surface text-foreground rounded-md shadow-md">
        {/* Category + number */}
        <div className="text-[14px] flex items-center justify-between px-4 py-3 opacity-50">
          <div className="w-16 h-3 rounded bg-foreground/10" />
          <div className="w-8 h-3 rounded bg-foreground/10" />
        </div>

        {/* Image */}
        <div className="w-full rounded-md bg-foreground/10 aspect-3/2" />
      </div>
    </div>
  )
}
