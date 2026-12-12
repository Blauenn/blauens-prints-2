import { SortAscendingIcon, XCircleIcon } from "@phosphor-icons/react"
import PrintsViewSettings from "./PrintsMenu/PrintsViewSettings"
import InputField from "#/components/ui/field/InputField"
import { usePrintsSearch } from "#/stores/usePrintsSearch"

type Props = {
  initialValue: string
}

export default function PrintsSearchBar({ initialValue }: Props) {
  const searchQuery = usePrintsSearch((state) => state.searchQuery)
  const setSearchQuery = usePrintsSearch((state) => state.setSearchQuery)

  const buttonStyles =
    "h-full self-stretch bg-surface hover:bg-surface/75 text-foreground rounded-md flex items-center justify-center gap-4 px-4 py-2 transition-all duration-200 cursor-pointer"

  return (
    <div className="w-full flex items-stretch gap-4 md:gap-8">
      <div className="flex items-stretch gap-2">
        {/* View settings button */}
        <PrintsViewSettings className={buttonStyles} />

        {/* Sort button */}
        <div className="opacity-50">
          <button
            type="button"
            onClick={() => console.log("Sort")}
            className={buttonStyles}
          >
            <SortAscendingIcon weight="bold" className="text-xl" />
            <p className="hidden md:block">Sort</p>
          </button>
        </div>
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
