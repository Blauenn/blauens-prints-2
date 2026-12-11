import { useState } from "react"
import SkeletonPrintImage from "./SkeletonPrintImage"

export default function SkeletonPrintsList() {
  const aspectRatios = [2 / 3, 3 / 2, 1, 4 / 5, 3 / 4]

  const [skeletons] = useState(() =>
    Array.from({ length: 30 }, (_, index) => ({
      id: index,
      aspectRatio:
        aspectRatios[Math.floor(Math.random() * aspectRatios.length)],
    })),
  )

  return (
    <div className="columns-[150px] gap-2">
      {skeletons.map((item, index) => (
        <div key={index} className="mb-2 break-inside-avoid">
          <SkeletonPrintImage aspectRatio={item.aspectRatio} />
        </div>
      ))}
    </div>
  )
}
