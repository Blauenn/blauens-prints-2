import PrintsList from "#/components/routes/prints/PrintsList"
import InputField from "#/components/ui/field/InputField"
import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"

export const Route = createFileRoute("/prints")({
  component: RouteComponent,
})

function RouteComponent() {
  const [search, setSearch] = useState<string>("")

  return (
    <>
      {/* Search fields */}
      <div className="w-full flex items-stretch gap-2 mb-8">
        <InputField
          value={search}
          setValue={setSearch}
          placeholder="Search for prints..."
        />
        <button
          type="button"
          onClick={() => console.log("Searching for:", search)}
          className="self-stretch bg-surface hover:bg-surface/75 text-foreground rounded-md flex items-center justify-center gap-4 px-4 py-2 transition-all duration-200 cursor-pointer"
        >
          <MagnifyingGlassIcon weight="bold" className="text-xl" />
          <p>Search</p>
        </button>
      </div>

      {/* Prints */}
      <PrintsList />
    </>
  )
}
