import type { getPrintDetails } from "#/data/prints.server"
import {
  ApertureIcon,
  CalendarIcon,
  CameraIcon,
  FileTextIcon,
  FrameCornersIcon,
  LightbulbIcon,
  LightningIcon,
  LightningSlashIcon,
  MountainsIcon,
  TimerIcon,
} from "@phosphor-icons/react"
import DetailLine from "./DetailLine"
import { shutterSpeed } from "#/utils/image"
import HorizontalLine from "#/components/ui/HorizontalLine"
import DetailLineStacked from "./DetailLineStacked"

type PrintDetails = NonNullable<Awaited<ReturnType<typeof getPrintDetails>>>

type Props = {
  image: PrintDetails["image"]
}

export default function ImageDetails({ image }: Props) {
  const {
    cameraName,
    cameraModel,
    lensModel,
    filename,
    width,
    height,
    exposureTime,
    aperture,
    iso,
    shotFocalLength,
    flash,
    datetimeOriginal,
  } = image

  const capturedDate = datetimeOriginal
    ? new Date(datetimeOriginal).toLocaleString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    : "N/A"

  return (
    <div className="flex flex-col gap-2 bg-surface text-foreground rounded-md shadow-md p-5">
      {/* Camera */}
      <div>
        <DetailLineStacked
          icon={<CameraIcon weight="duotone" className="text-2xl" />}
          label="Camera"
        >
          <>
            <p className="text-xl font-black tracking-wide">
              {cameraName} {cameraModel}
            </p>
            {lensModel !== "----" && (
              <p className="text-md tracking-wide mt-1">{image.lensModel}</p>
            )}
          </>
        </DetailLineStacked>
      </div>

      <HorizontalLine className="my-3" />

      {/* Filename */}
      <DetailLine
        icon={<FileTextIcon weight="duotone" className="text-2xl" />}
        label="File name"
        value={filename}
      />

      {/* Size/Dimensions */}
      <DetailLine
        icon={<FrameCornersIcon weight="duotone" className="text-2xl" />}
        label="Size"
        value={`${width}x${height}px`}
      />

      {/* ISO */}
      <DetailLine
        icon={<LightbulbIcon weight="duotone" className="text-2xl" />}
        label="Sensitivity"
        value={`ISO ${iso}`}
        className="mt-3"
      />

      {/* Exposure time */}
      <DetailLine
        icon={<TimerIcon weight="duotone" className="text-2xl" />}
        label="Exposure time"
        value={`${shutterSpeed(Number(exposureTime))}s`}
      />

      {/* Aperture */}
      <DetailLine
        icon={<ApertureIcon weight="duotone" className="text-2xl" />}
        label="Aperture"
        value={aperture ? `f/${aperture}` : "N/A"}
      />

      {/* Shot focal length */}
      <DetailLine
        icon={<MountainsIcon weight="duotone" className="text-2xl" />}
        label="Focal length"
        value={shotFocalLength ? `${shotFocalLength}mm` : "N/A"}
      />

      {/* Flash */}
      <DetailLine
        icon={
          flash ? (
            <LightningIcon weight="duotone" className="text-2xl" />
          ) : (
            <LightningSlashIcon weight="duotone" className="text-2xl" />
          )
        }
        label="Flash"
        value={flash ? "Fired" : "Not fired"}
      />

      <HorizontalLine className="my-2" />

      {/* Captured date*/}
      <DetailLine
        icon={<CalendarIcon weight="duotone" className="text-2xl" />}
        label="Captured date"
        value={`${capturedDate}`}
      />
    </div>
  )
}
