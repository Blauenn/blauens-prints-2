import { MagnifyingGlassIcon, SortAscendingIcon } from "@phosphor-icons/react"
import PrintsViewSettings from "./PrintsMenu/PrintsViewSettings"
import InputField from "#/components/ui/field/InputField"
import { useState } from "react"

export default function PrintsSearchBar() {
  const [search, setSearch] = useState<string>("")

  const buttonStyles =
    "h-full self-stretch bg-surface hover:bg-surface/75 text-foreground rounded-md flex items-center justify-center gap-4 px-4 py-2 transition-all duration-200 cursor-pointer"

  return (
    <div className="w-full flex items-stretch gap-2">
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
        value={search}
        setValue={setSearch}
        placeholder="Search for prints..."
        name="prints-search"
        className="mr-2"
      />

      {/* Search button */}
      <button
        type="button"
        onClick={() => console.log("Searching for:", search)}
        className={buttonStyles}
      >
        <MagnifyingGlassIcon weight="bold" className="text-xl" />
        <p className="hidden md:block">Search</p>
      </button>
    </div>
  )
}
