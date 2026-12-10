import { Categories } from "#/constants/categories"
import type { getPrintDetails } from "#/data/prints.server"

type Props = {
  image: NonNullable<Awaited<ReturnType<typeof getPrintDetails>>>["image"]
}

export default function ImageCard({ image }: Props) {
  const { categoryId, number, thumbnailUrl, imageUrl, width, height } = image

  let verticalImage = true
  if (width && height) {
    if (width < height) {
      verticalImage = true
    } else {
      verticalImage = false
    }
  }

  return (
    <div className="w-full flex justify-center">
      <div
        // Shorten the image card's width if it's a vertical image...
        // but only if the image is availble.
        className={`${verticalImage && Boolean(imageUrl ?? thumbnailUrl) ? "w-[75%] sm:w-full" : "w-full"} bg-surface text-foreground rounded-md shadow-md`}
      >
        {/* Category + number */}
        <div className="text-[14px] flex items-center justify-between px-4 py-2.5 opacity-50">
          <p className="font-semibold">{Categories[categoryId - 1].name}</p>
          <p className="font-semibold">{number}</p>
        </div>

        {/* Image */}
        <div className="">
          {(imageUrl ?? thumbnailUrl) ? (
            <img
              src={imageUrl ?? thumbnailUrl}
              className={`w-full h-full object-cover rounded-md bg-foreground/5`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-foreground/10 rounded-md shadow-md px-4 aspect-3/2">
              <p className="text-xl text-center font-semibold text-foreground opacity-25">
                No image available
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
