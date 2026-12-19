const aspectRatios = ["3/4", "4/3", "2/3", "3/2", "5/4", "4/5"]

const shuffledRatios = [...aspectRatios].sort(() => Math.random() - 0.5)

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
              aspectRatio: shuffledRatios[index % shuffledRatios.length],
            }}
          />
        </div>
      ))}
    </div>
  )
}
