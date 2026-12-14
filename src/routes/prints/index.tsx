import PrintsList from "#/components/routes/prints/PrintsList"
import PrintsSearchBar from "#/components/routes/prints/PrintsSearchBar"
import ScrollToTopButton from "#/components/ui/ScrollToTopButton"
import { usePrintsSearch } from "#/stores/usePrintsSearch"
import { createFileRoute } from "@tanstack/react-router"
import { useEffect, useState } from "react"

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

  const [showScrollToTop, setShowScrollToTop] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setShowScrollToTop(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Scroll to the top once page load
  // useEffect(() => {
  //   requestAnimationFrame(() => {
  //     window.scrollTo({
  //       top: 0,
  //       behavior: "smooth",
  //     })
  //   })
  // }, [])

  return (
    <div className="relative">
      {/* Search bar */}
      <div className="md:hidden mb-8">
        <PrintsSearchBar initialValue={search ?? ""} />
      </div>

      {/* Prints */}
      <div className="md:mt-2">
        <PrintsList />
      </div>

      {/* Scroll to top button */}
      {showScrollToTop && (
        <div className="fixed bottom-6 right-6">
          <ScrollToTopButton />
        </div>
      )}
    </div>
  )
}
