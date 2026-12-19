import HorizontalLine from "#/components/ui/HorizontalLine"
import { Categories } from "#/constants/categories"
import type { getPrints } from "#/data/prints.server"
import { usePrintsSort } from "#/stores/usePrintsSort"
import { usePrintsView } from "#/stores/usePrintsView"
import {
  BookBookmarkIcon,
  CameraIcon,
  CheckCircleIcon,
  CopyrightIcon,
  FacebookLogoIcon,
  FileTextIcon,
  HashIcon,
  ImageBrokenIcon,
  InstagramLogoIcon,
  TagIcon,
} from "@phosphor-icons/react"
import { Link, useLocation } from "@tanstack/react-router"

type Props = {
  print: Awaited<ReturnType<typeof getPrints>>[number]
  searchQuery: string
}

export default function PrintImage({ print, searchQuery }: Props) {
  // Routes / URLs
  const location = useLocation()
  const returnTo = location.pathname + location.searchStr + location.hash

  // View settings
  const dimDelivered = usePrintsView((state) => state.dimDelivered)
  const imageOnly = usePrintsView((state) => state.imageOnly)

  const sortByPerson = usePrintsSort((state) => state.person)

  const query = searchQuery.trim().toLowerCase()

  const matchIcons = {
    Category: { icon: TagIcon, weight: "bold" },
    "Image number": { icon: HashIcon, weight: "bold" },
    Photographer: { icon: CameraIcon, weight: "fill" },
    Copyright: { icon: CopyrightIcon, weight: "fill" },
    Filename: { icon: FileTextIcon, weight: "bold" },
    Keyword: { icon: BookBookmarkIcon, weight: "bold" },
    Facebook: { icon: FacebookLogoIcon, weight: "fill" },
    Instagram: { icon: InstagramLogoIcon, weight: "fill" },
  } as const

  const matchedValues = [
    { label: "Category", value: print.category.name },
    { label: "Image number", value: print.image.number?.toString() },
    { label: "Photographer", value: print.image.photographer },
    { label: "Copyright", value: print.image.copyright },
    { label: "Filename", value: print.image.filename },
    ...(print.image.keywords ?? []).map((keyword) => ({
      label: "Keyword",
      value: keyword,
    })),
    ...print.printJobs.flatMap(({ person }) => [
      { label: "Facebook", value: person.facebook },
      { label: "Instagram", value: person.instagram },
    ]),
  ].filter((item) => item.value?.toLowerCase().includes(query))

  const firstMatch = matchedValues[0]
  const matchIcon = firstMatch
    ? matchIcons[firstMatch.label as keyof typeof matchIcons]
    : undefined

  const allDelivered = print.printJobs.every(
    (job) => job.printJob.deliveredAt !== null,
  )

  // Only sort when sortedByPerson is enabled
  const sortedPrintJobs = sortByPerson
    ? [...print.printJobs].sort((a, b) => {
        const handleA = a.person.facebook || a.person.instagram || ""
        const handleB = b.person.facebook || b.person.instagram || ""

        return handleA.localeCompare(handleB)
      })
    : print.printJobs

  return (
    <Link
      to="/prints/$id"
      params={{ id: String(print.image.id) }}

      state={(prev) => ({
        ...prev,
        returnTo,
      })}
    >
      <div
        className={`${dimDelivered && allDelivered && "opacity-40"}
	  @container bg-surface text-foreground rounded-md overflow-hidden shadow-md shadow-surface/25 hover:scale-102 transition-all duration-200 cursor-pointer`}
      >
        <div
          className={`w-full relative rounded-md ${
            print.image.width && print.image.height
              ? print.image.width > print.image.height
                ? "aspect-3/2"
                : "aspect-2/3"
              : "aspect-square"
          }`}
        >
          {/* Category + number */}
          {!imageOnly && (
            <div className="flex items-center justify-between px-2 py-1.5 gap-4">
              <p className="text-[11px] font-semibold opacity-50 w-full truncate">
                <span className="hidden @[160px]:inline">
                  {print.category.name}
                </span>
                <span className="@[160px]:hidden">
                  {Categories[print.category.id - 1].name_short}
                </span>
              </p>
              <p
                className={`text-[11px] ${
                  searchQuery && firstMatch?.label === "Image number"
                    ? "bg-highlight text-surface font-black rounded-sm px-1"
                    : "opacity-50 font-semibold"
                }`}
              >
                {print.image.number}
              </p>
            </div>
          )}

          {/* Image */}
          {(print.image.thumbnailUrl ?? print.image.imageUrl) ? (
            <img
              src={print.image.thumbnailUrl || print.image.imageUrl}
              alt={print.image.filename}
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

        {/* Names */}
        {!imageOnly && (
          <div className="flex flex-col px-2 py-2">
            {sortedPrintJobs.map((job) => (
              <div
                key={job.printJob.personId}
                className={`${job.printJob.deliveredAt && "opacity-40"}
	      flex items-start gap-1`}
              >
                {job.printJob.deliveredAt && (
                  <CheckCircleIcon
                    weight="fill"
                    className="basis-[10%] text-[14px] mt-0.5 mb-px opacity-80 text-green-400"
                  />
                )}
                <p
                  className={`text-[11px] font-semibold opacity-80
		${job.printJob.deliveredAt && "text-green-400"}
		`}
                >
                  {job.person.facebook || job.person.instagram}
                </p>
              </div>
            ))}

            {/* Matched search item*/}
            {query && matchIcon && firstMatch.label != "Image number" && (
              <>
                {print.printJobs.length > 1 && (
                  <HorizontalLine className="mt-1.5" />
                )}

                <div className="flex items-start gap-1 text-highlight mt-1.5 opacity-80">
                  <matchIcon.icon
                    weight={matchIcon.weight}
                    className="basis-[10%] text-[14px] mt-0.5 mb-px"
                  />
                  <p className="basis-[90%] text-[11px] font-semibold">
                    {firstMatch.value}
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
