import { MagnifyingGlassIcon, XCircleIcon } from "@phosphor-icons/react"
import PrintsViewSettings from "./PrintsMenu/PrintsViewSettings"
import InputField from "#/components/ui/field/InputField"
import { usePrintsSearch } from "#/stores/usePrintsSearch"
import PrintSortSettings from "./PrintsMenu/PrintSortSettings"
import { Link, useNavigate } from "@tanstack/react-router"

type Props = {
  initialValue: string
  invertColors?: boolean
}

export default function PrintsSearchBar({
  initialValue,
  invertColors = false,
}: Props) {
  const navigate = useNavigate()

  const searchQuery = usePrintsSearch((state) => state.searchQuery)
  const setSearchQuery = usePrintsSearch((state) => state.setSearchQuery)
  const submitSearch = usePrintsSearch((state) => state.submitSearch)

  const buttonStyles = `h-full self-stretch rounded-md flex items-center justify-center gap-4 p-3 md:px-4 md:py-2.5 transition-all duration-200 ${
    invertColors
      ? "bg-surface text-foreground"
      : "bg-foreground text-surface md:bg-foreground md:text-surface"
  }`

  const hoverStyles = invertColors
    ? "bg-surface md:hover:bg-surface/75"
    : "hover:bg-surface/75 md:hover:bg-foreground/75"

  return (
    <div className="w-full flex items-stretch gap-4">
      <div className="flex items-stretch gap-2">
        {/* View settings button */}
        <PrintsViewSettings
          className={`${buttonStyles} ${hoverStyles} cursor-pointer`}
        />

        {/* Sort button */}
        <PrintSortSettings
          className={`${buttonStyles} ${hoverStyles} cursor-pointer`}
        />
      </div>

      {/* Search field */}
      <div className="w-full flex items-stretch gap-2">
        <InputField
          icon={MagnifyingGlassIcon}
          value={searchQuery || initialValue}
          setValue={setSearchQuery}
          placeholder="Search for prints..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              submitSearch()

              navigate({
                to: "/prints",
                search: { search: searchQuery.trim() },
              })
            }
          }}
          className="w-full flex-1"
        >
          <button onClick={() => setSearchQuery("")}>
            <XCircleIcon
              weight="fill"
              className="text-xl text-surface/80 hover:opacity-80 transition-all duration-200 cursor-pointer"
            />
          </button>
        </InputField>

        <div className="hidden sm:flex items-stretch">
          <Link
            to="/prints"
            disabled={searchQuery.trim() == ""}
            search={{ search: searchQuery.trim() || undefined }}
            onClick={(e) => {
              if (!searchQuery.trim()) {
                e.preventDefault()
                return
              }

              submitSearch()
            }}
            className={`${buttonStyles} ${!searchQuery.trim() ? "opacity-50 cursor-default" : hoverStyles}`}
          >
            <MagnifyingGlassIcon weight="bold" className="text-xl" />
            <p className="hidden xl:block">Search</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
