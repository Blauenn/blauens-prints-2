import PrintsList from "#/components/routes/prints/PrintsList"
import PrintsSearchBar from "#/components/routes/prints/PrintsSearchBar"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/prints/")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      {/* Search bar */}
      <div className="mb-8">
        <PrintsSearchBar />
      </div>

      {/* Prints */}
      <PrintsList />
    </>
  )
}
