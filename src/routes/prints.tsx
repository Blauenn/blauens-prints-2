import PrintsList from "#/components/routes/prints/PrintsList"
import InputField from "#/components/ui/field/InputField"
import {
  MagnifyingGlassIcon,
  SlidersIcon,
  SortAscendingIcon,
} from "@phosphor-icons/react"
import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"

export const Route = createFileRoute("/prints")({
  component: RouteComponent,
})

function RouteComponent() {
  const [search, setSearch] = useState<string>("")

  const buttonStyles =
    "self-stretch bg-surface hover:bg-surface/75 text-foreground rounded-md flex items-center justify-center gap-4 px-4 py-2 transition-all duration-200 cursor-pointer"

  return (
    <>
      {/* Search fields */}
      <div className="w-full flex items-stretch gap-2 mb-8">
        <div className="flex items-center gap-2">
          {/* Filter button */}
          <button
            type="button"
            onClick={() => console.log("Filter")}
            className={buttonStyles}
          >
            <SlidersIcon weight="bold" className="text-xl" />
            <p className="hidden md:block">Filters</p>
          </button>

          {/* Filter button */}
          <button
            type="button"
            onClick={() => console.log("Sort")}
            className={buttonStyles}
          >
            <SortAscendingIcon weight="bold" className="text-xl" />
            <p className="hidden md:block">Sort</p>
          </button>
        </div>

        {/* Search field */}
        <InputField
          value={search}
          setValue={setSearch}
          placeholder="Search for prints..."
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

      {/* Prints */}
      <PrintsList />
    </>
  )
}
