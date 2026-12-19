import type { getPrintDetails } from "#/data/prints.server"
import {
  ApertureIcon,
  CameraIcon,
  ClockIcon,
  CopyrightIcon,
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

export default function ImageTechnicalDetails({ image }: Props) {
  const {
    cameraName,
    cameraModel,
    lensModel,
    filename,
    categoryId,
    width,
    height,
    exposureTime,
    aperture,
    iso,
    shotFocalLength,
    flash,
    photographer,
    copyright,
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

  const iconSize = "text-xl"

  return (
    <div className="w-full flex flex-col gap-2 bg-surface text-foreground rounded-md shadow-md p-5">
      <div className="flex flex-col gap-6">
        {/* Camera */}
        <DetailLineStacked
          icon={<CameraIcon weight="duotone" className="text-xl" />}
          label="Camera + lens"
        >
          <>
            <p className="text-md font-black tracking-wide">
              {cameraName} {cameraModel}
            </p>
            {lensModel !== "----" && (
              <p className="text-sm tracking-wide mt-1 opacity-80">
                {image.lensModel}
              </p>
            )}
          </>
        </DetailLineStacked>
      </div>

      <HorizontalLine className="my-3" />

      {/* ISO */}
      <DetailLine
        icon={<LightbulbIcon weight="duotone" className={`${iconSize}`} />}
        label="Sensitivity"
        value={`ISO ${iso}`}
      />

      {/* Exposure time */}
      <DetailLine
        icon={<TimerIcon weight="duotone" className={`${iconSize}`} />}
        label="Exposure time"
        value={`${shutterSpeed(Number(exposureTime))}s`}
      />

      {/* Aperture */}
      <DetailLine
        icon={<ApertureIcon weight="duotone" className={`${iconSize}`} />}
        label="Aperture"
        value={aperture ? `f/${aperture}` : "N/A"}
      />

      {/* Shot focal length */}
      <DetailLine
        icon={<MountainsIcon weight="duotone" className={`${iconSize}`} />}
        label="Focal length"
        value={shotFocalLength ? `${shotFocalLength}mm` : "N/A"}
      />

      {/* Flash */}
      <DetailLine
        icon={
          flash ? (
            <LightningIcon weight="duotone" className={`${iconSize}`} />
          ) : (
            <LightningSlashIcon weight="duotone" className={`${iconSize}`} />
          )
        }
        label="Flash"
        value={flash ? "Fired" : "Not fired"}
      />

      <HorizontalLine className="my-2" />

      {/* Filename */}
      <DetailLine
        icon={<FileTextIcon weight="duotone" className={`${iconSize}`} />}
        label="File name"
        value={filename}
      />

      {/* Size/Dimensions */}
      <DetailLine
        icon={<FrameCornersIcon weight="duotone" className={`${iconSize}`} />}
        label="Size"
        value={`${width}x${height}px`}
      />

      <HorizontalLine className="my-2" />

      <div className="flex flex-col gap-2">
        {categoryId === 1 && (
          <div className="flex flex-col gap-2 mb-2">
            {/* Photographer */}
            {photographer && (
              <DetailLine
                icon={<CameraIcon weight="duotone" className={`${iconSize}`} />}
                label="Photographed by"
                value={photographer}
              />
            )}

            {/* Copyright */}
            {copyright && (
              <DetailLine
                icon={
                  <CopyrightIcon weight="duotone" className={`${iconSize}`} />
                }
                label="Copyright"
                value={copyright}
              />
            )}
          </div>
        )}

        {/* Captured date */}
        <DetailLine
          icon={<ClockIcon weight="duotone" className={`${iconSize}`} />}
          label="Captured date"
          value={`${capturedDate}`}
        />
      </div>
    </div>
  )
}
