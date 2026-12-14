import { Masonry } from "masonic"
import PrintImage from "./PrintImage"
import SkeletonPrintsList from "./skeletons/SkeletonPrintsList"
import { usePrintsSearch } from "#/stores/usePrintsSearch"
import { mergePrints } from "#/utils/mergePrints"
import { SmileySadIcon, SpinnerIcon } from "@phosphor-icons/react"
import { useDebounce } from "#/hooks/prints/search/useDebounce"
import { useDiscoveredPrints } from "#/hooks/prints/search/useDiscoveredPrints"
import { useNormalPrints } from "#/hooks/prints/search/useNormalPrints"
import { useSearchExistingIds } from "#/hooks/prints/search/useSearchExistingIds"
import { usePrints } from "#/hooks/prints/usePrints"
import { useDiscoveredPrintsSync } from "#/hooks/prints/search/useDiscoveredPrintsSync"
import { useEffect } from "react"
import { useNavigate } from "@tanstack/react-router"
import { usePrintsSort } from "#/stores/usePrintsSort"
import type { PrintSummary } from "#/data/prints.server"
import { usePrintsView } from "#/stores/usePrintsView"

export default function PrintsList() {
  // Search stores
  const searchQuery = usePrintsSearch((state) => state.searchQuery)
  const isInitialized = usePrintsSearch((state) => state.isInitialized)

  // View stores
  const showDelivered = usePrintsView((state) => state.showDelivered)
  const setShowDelivered = usePrintsView((state) => state.setShowDelivered)

  // Sort stores
  const descending = usePrintsSort((state) => state.descending)

  const sortByDateTaken = usePrintsSort((state) => state.dateTaken)
  const sortByPerson = usePrintsSort((state) => state.person)

  let sortBy = []

  if (sortByDateTaken) {
    sortBy.push("dateTaken")
  }
  if (sortByPerson) {
    sortBy.push("person")
  }

  const debouncedSearchQuery = useDebounce(searchQuery, 400)
  const activeSearchQuery = searchQuery === "" ? "" : debouncedSearchQuery

  const navigate = useNavigate({ from: "/prints" })

  // Update search values from URL params.
  useEffect(() => {
    if (!isInitialized || activeSearchQuery !== searchQuery) return

    navigate({
      search: (prev) => ({
        ...prev,
        search: activeSearchQuery || undefined,
      }),
      replace: true,
    })
  }, [activeSearchQuery, searchQuery, navigate, isInitialized])

  const { data: discoveredPrints = [] } = useDiscoveredPrints(showDelivered)

  // If the pagination has reached the prints that's discovered by searched...
  // that print will be removed from discoveredPrints.
  // This is to reduce the size of the request sent by the client.

  // Normal prints: The prints that are fetched by pagination (normal behavior).
  const { data: normalPrintData } = useNormalPrints(
    showDelivered,
    sortBy,
    descending,
  )

  const normalPrints = normalPrintData?.pages.flat() ?? []
  const normalPrintIds = normalPrints.map((print) => print.image.id)

  // If the user has not searched, the fetch just goes normally.

  // If the user has searched, and found prints, those found prints will now be in allPrints...
  // (the main list that's displayed). And those found prints will be added to discoveredPrints,
  // when the user scrolls down to request more prints or search onces more...
  // the discovered/searched prints will not be sent back again. (Excluded when doing DB query.).

  const searchExistingIds = useSearchExistingIds(
    activeSearchQuery,
    showDelivered,
    normalPrintIds,
    discoveredPrints,
  )

  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePrints(
    searchExistingIds,
    activeSearchQuery,
    showDelivered,
    sortBy,
    descending,
  )

  // All prints
  const prints = data?.pages.flat() ?? []

  // Searched prints
  useDiscoveredPrintsSync(prints, activeSearchQuery, showDelivered)

  const searchTerms = activeSearchQuery
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  const matchingDiscoveredPrints = [
    ...discoveredPrints,
    ...normalPrints,
    ...prints,
  ].filter((print) => {
    return searchTerms.every((term) => {
      return (
        print.image.number?.toString().includes(term) ||
        print.image.filename.toLowerCase().includes(term) ||
        print.image.keywords?.some((keyword) =>
          keyword.toLowerCase().includes(term),
        ) ||
        print.category.name.toLowerCase().includes(term) ||
        print.printJobs.some(
          ({ person }) =>
            person.facebook?.toLowerCase().includes(term) ||
            person.instagram?.toLowerCase().includes(term),
        )
      )
    })
  })

  // All prints, with searched items
  const mergedPrints = searchTerms
    ? mergePrints(matchingDiscoveredPrints, prints)
    : mergePrints(discoveredPrints, normalPrints, prints)

  const sortedPrints = [...mergedPrints].sort((a, b) => {
    if (sortByPerson) {
      const getLowestHandle = (print: PrintSummary) =>
        print.printJobs
          .flatMap((job) => [job.person.facebook, job.person.instagram])
          .filter((handle): handle is string => handle !== null)
          .sort((a, b) => a.localeCompare(b))[0] ?? ""

      const personComparison = getLowestHandle(a).localeCompare(
        getLowestHandle(b),
      )

      if (personComparison !== 0) {
        return descending ? -personComparison : personComparison
      }
    }

    const dateA = a.image.datetimeOriginal
    const dateB = b.image.datetimeOriginal

    if (dateA === null && dateB !== null) return -1
    if (dateB === null && dateA !== null) return 1

    const dateComparison = String(dateA).localeCompare(String(dateB))

    return descending
      ? -dateComparison || a.image.id - b.image.id
      : dateComparison || b.image.id - a.image.id
  })

  // The final prints to be displayed
  const displayedPrints = sortedPrints

  // Load more when user scrolls to the end of the page...
  // instead of checking how much prints we have.
  useEffect(() => {
    function handleScroll() {
      const isNearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 200

      if (isNearBottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  // HTML

  if (isPending) {
    return <SkeletonPrintsList />
  }

  if (isError) {
    return <p>Something went wrong.</p>
  }

  if (displayedPrints.length == 0) {
    return (
      <div className="min-h-64 flex items-center justify-center opacity-80">
        <div className="flex flex-col items-center gap-4">
          <SmileySadIcon size={80} weight="duotone" />
          <p className="text-lg text-center font-semibold">
            No items matched your search
          </p>
          {!showDelivered && (
            <>
              <p className="opacity-75">
                Delivered images are currently hidden
              </p>
              <button
                onClick={() => {
                  setShowDelivered(true)
                }}
                className="bg-primary hover:bg-primary/50 text-foreground rounded-md px-4 py-2 transition-all duration-200 cursor-pointer"
              >
                Show delivered images
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      <Masonry
        key={`${showDelivered}-${activeSearchQuery}-${sortBy.join(",")}-${descending}`}
        items={displayedPrints}
        render={({ data: print }) => (
          <PrintImage print={print} searchQuery={activeSearchQuery} />
        )}
        columnWidth={152}
        columnGutter={8}
        rowGutter={8}
        itemKey={(print) => print.image.id}
      />

      <div className="mt-12">
        {/* Loading indicator */}
        {isFetchingNextPage ? (
          <div className="flex items-center justify-center mt-12 opacity-50">
            <div className="flex flex-col gap-4 items-center">
              <SpinnerIcon size={32} weight="bold" className="animate-spin" />
              <p className="font-semibold">Loading more prints...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Items count */}
            <p className="text-md font-semibold text-center mb-6 leading-10">
              {!activeSearchQuery ? (
                <>
                  Displaying
                  <span className="bg-primary/80 text-foreground rounded-md shadow-md px-2 py-1.5 mx-2">
                    {displayedPrints.length}
                  </span>
                  items
                </>
              ) : (
                !hasNextPage && (
                  <>
                    <span className="opacity-50">Searching for</span>
                    <span className="bg-primary/80 text-foreground rounded-md shadow-md px-3 py-1.5 mx-2">
                      {activeSearchQuery}
                    </span>
                    <span className="opacity-50">and found</span>
                    <span className="bg-primary/80 text-foreground rounded-md shadow-md px-2 py-1.5 mx-2">
                      {displayedPrints.length}
                    </span>
                    <span className="opacity-50">items</span>
                  </>
                )
              )}
            </p>
          </>
        )}
      </div>
    </>
  )
}
