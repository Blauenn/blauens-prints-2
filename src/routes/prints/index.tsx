import PrintsList from "#/components/routes/prints/PrintsList"
import PrintsSearchBar from "#/components/routes/prints/PrintsSearchBar"
import { usePrintsSearch } from "#/stores/usePrintsSearch"
import { createFileRoute } from "@tanstack/react-router"
import { useEffect } from "react"

export const Route = createFileRoute("/prints/")({
  validateSearch: (search: Record<string, unknown>) => ({
    search: typeof search.search === "string" ? search.search : undefined,
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const { search } = Route.useSearch()

  const setSearchQuery = usePrintsSearch((state) => state.setSearchQuery)
  const setIsInitialized = usePrintsSearch((state) => state.setIsInitialized)

  useEffect(() => {
    setSearchQuery(search ?? "")
    setIsInitialized(true)
  }, [search, setSearchQuery, setIsInitialized])

  return (
    <>
      {/* Search bar */}
      <div className="mb-8">
        <PrintsSearchBar initialValue={search ?? ""} />
      </div>

      {/* Prints */}
      <PrintsList />
    </>
  )
}
