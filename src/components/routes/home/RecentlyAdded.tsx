import { Masonry } from "masonic"
import RecentlyAddedImage from "./RecentlyAddedImage"
import useScreenSize from "#/hooks/useScreenSize"
import SkeletonRecentlyAdded from "./skeletons/SkeletonRecentlyAdded"
import { useRecentlyAdded } from "#/hooks/home/useRecentlyAdded"
import { useRouterState } from "@tanstack/react-router"

export default function RecentlyAdded() {
  // Routes
  const pathname = useRouterState({
    select: (state) => state.resolvedLocation?.pathname,
  })

  const width = useScreenSize()

  const amount =
    width >= 1280
      ? 50
      : width >= 1096
        ? 44
        : width >= 960
          ? 36
          : width >= 824
            ? 30
            : width >= 688
              ? 25
              : width >= 552
                ? 20
                : 16

  const columnWidth = width < 416 ? 96 : 128

  const { data: images = [], isPending } = useRecentlyAdded(amount)

  if (isPending) return <SkeletonRecentlyAdded />

  return (
    <div className="w-full flex justify-center">
      <Masonry
        key={`${images.map((image) => image.id).join(",")}-${amount}-${pathname}`}
        items={images}
        render={({ data: image }) => <RecentlyAddedImage image={image} />}
        columnWidth={columnWidth}
        columnGutter={8}
        rowGutter={8}
        itemKey={(image) => image.id}
      />
    </div>
  )
}
