type Props = {
  amount: number
}

export default function SkeletonRecentlyAdded({ amount }: Props) {
  const heights = [160, 220, 180, 240, 150, 200, 230, 170]

  return (
    <div className="w-full [column-width:128px] gap-x-2">
      {Array.from({ length: amount }, (_, index) => (
        <div
          key={index}
          className="break-inside-avoid mb-2 rounded-md overflow-hidden bg-surface shadow-md shadow-surface/25"
        >
          <div
            className="w-full bg-foreground/10 animate-pulse"
            style={{ height: heights[index % heights.length] }}
          />
        </div>
      ))}
    </div>
  )
}
