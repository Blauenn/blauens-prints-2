const aspectRatios = ["1/1", "3/4", "4/3", "2/3", "3/2", "5/4", "4/5", "16/9"]

export default function SkeletonRecentlyAdded() {
  return (
    <div className="w-full [column-width:128px] gap-x-2">
      {Array.from({ length: 128 }, (_, index) => (
        <div
          key={index}
          className="break-inside-avoid mb-2 rounded-md overflow-hidden bg-surface shadow-md shadow-surface/25"
        >
          <div
            className="w-full bg-foreground/10 animate-pulse"
            style={{
              aspectRatio:
                aspectRatios[
                  (index * 5 + Math.floor(index / 8)) % aspectRatios.length
                ],
            }}
          />
        </div>
      ))}
    </div>
  )
}
