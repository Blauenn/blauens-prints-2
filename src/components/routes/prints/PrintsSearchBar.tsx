import { XCircleIcon } from "@phosphor-icons/react"
import PrintsViewSettings from "./PrintsMenu/PrintsViewSettings"
import InputField from "#/components/ui/field/InputField"
import { usePrintsSearch } from "#/stores/usePrintsSearch"
import PrintSortSettings from "./PrintsMenu/PrintSortSettings"

type Props = {
  initialValue: string
  invertColors?: boolean
}

export default function PrintsSearchBar({
  initialValue,
  invertColors = false,
}: Props) {
  const searchQuery = usePrintsSearch((state) => state.searchQuery)
  const setSearchQuery = usePrintsSearch((state) => state.setSearchQuery)

  const buttonStyles = `${
    !invertColors &&
    "bg-surface hover:bg-surface/75 text-foreground md:bg-foreground md:hover:bg-foreground/75 md:text-surface"
  } bg-surface hover:bg-surface/75 text-foreground h-full self-stretch rounded-md flex items-center justify-center gap-4 px-4 py-2 transition-all duration-200 cursor-pointer`

  return (
    <div className="w-full flex items-stretch gap-4">
      <div className="flex items-stretch gap-2">
        {/* View settings button */}
        <PrintsViewSettings className={buttonStyles} />

        {/* Sort button */}
        <PrintSortSettings className={buttonStyles} />
      </div>

      {/* Search field */}
      <InputField
        value={searchQuery || initialValue}
        setValue={setSearchQuery}
        placeholder="Search for prints..."
      >
        <button onClick={() => setSearchQuery("")}>
          <XCircleIcon
            weight="fill"
            className="text-xl text-surface/80 hover:opacity-80 transition-all duration-200 cursor-pointer"
          />
        </button>
      </InputField>
    </div>
  )
}
