import HorizontalLine from "#/components/ui/HorizontalLine"
import SkeletonDetailLine from "./SkeletonDetailLine"

export default function SkeletonImageDetails() {
  const iconSize = "text-xl"

  return (
    <div className="flex flex-col gap-2 bg-surface text-foreground rounded-md shadow-md p-5 animate-pulse">
      {/* Camera */}
      <div>
        <div className="flex items-start gap-3">
          <div className={`w-6 h-6 rounded bg-foreground/10 ${iconSize}`} />
          <div className="flex-1">
            <div className="w-28 h-3 rounded bg-foreground/10 mb-3" />
            <div className="w-40 h-4 rounded bg-foreground/10" />
            <div className="w-32 h-3 rounded bg-foreground/10 mt-2" />
          </div>
        </div>
      </div>

      <HorizontalLine className="my-3" />

      {/* ISO */}
      <SkeletonDetailLine />

      {/* Exposure time */}
      <SkeletonDetailLine />

      {/* Aperture */}
      <SkeletonDetailLine />

      {/* Focal length */}
      <SkeletonDetailLine />

      {/* Flash */}
      <SkeletonDetailLine />

      <HorizontalLine className="my-2" />

      {/* Filename */}
      <SkeletonDetailLine />

      {/* Dimensions */}
      <SkeletonDetailLine />

      <HorizontalLine className="my-2" />

      {/* Photograpger */}
      <SkeletonDetailLine />

      {/* Copyright */}
      <SkeletonDetailLine />

      {/* Captured date */}
      <SkeletonDetailLine className="mt-2" />
    </div>
  )
}
