import { useState } from "react"
import PrintImageSkeleton from "./PrintImageSkeleton"

export default function PrintsListSkeleton() {
  const aspectRatios = [2 / 3, 3 / 2, 1, 4 / 5, 3 / 4]

  const [skeletons] = useState(() =>
    Array.from({ length: 30 }, (_, index) => ({
      id: index,
      aspectRatio:
        aspectRatios[Math.floor(Math.random() * aspectRatios.length)],
    })),
  )

  return (
    <div className="columns-2 gap-2">
      {skeletons.map((item) => (
        <div key={item.id} className="mb-2 break-inside-avoid">
          <PrintImageSkeleton aspectRatio={item.aspectRatio} />
        </div>
      ))}
    </div>
  )
}
