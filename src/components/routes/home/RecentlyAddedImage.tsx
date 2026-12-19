import { ImageBrokenIcon } from "@phosphor-icons/react"
import { Link, useLocation } from "@tanstack/react-router"

type Props = {
  image: {
    id: number
    imageUrl: string | null
    thumbnailUrl: string | null
    width: number | null
    height: number | null
  }
}

export default function RecentlyAddedImage({ image }: Props) {
  // Routes / URLs
  const location = useLocation()
  const returnTo = location.pathname + location.searchStr + location.hash

  return (
    <Link
      to="/prints/$id"
      params={{ id: String(image.id) }}
      state={(prev) => ({
        ...prev,
        returnTo,
      })}
    >
      <div className="@container bg-surface text-foreground rounded-md overflow-hidden shadow-md shadow-surface/25 hover:scale-102 transition-all duration-200 cursor-pointer">
        <div
          className={`w-full relative rounded-md ${
            image.width && image.height
              ? image.width > image.height
                ? "aspect-3/2"
                : "aspect-2/3"
              : "aspect-square"
          }`}
        >
          {/* Image */}
          {(image.thumbnailUrl ?? image.imageUrl) ? (
            <img
              src={image.thumbnailUrl ?? image.imageUrl!}
              alt={`image-${image.id}`}
              className="text-[10px] w-full h-full object-cover rounded-md bg-foreground/5"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-foreground/5 rounded-md">
              <div className="flex flex-col items-center justify-center gap-2 opacity-25 px-4">
                <ImageBrokenIcon size={32} weight="duotone" />
                <p className="text-sm text-center font-semibold text-foreground">
                  No image available
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
