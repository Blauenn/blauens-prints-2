import { usePrints } from "#/hooks/usePrints"
import { Masonry, useInfiniteLoader } from "masonic"
import { useCallback, useEffect } from "react"
import PrintImage from "./PrintImage"
import { usePrintsStore } from "#/stores/usePrintsStore"
import SkeletonPrintsList from "./skeletons/SkeletonPrintsList"
import { usePrintsSearch } from "#/stores/usePrintsSearch"

export default function PrintsList() {
  const showDelivered = usePrintsStore((state) => state.showDelivered)
  const searchQuery = usePrintsSearch((state) => state.searchQuery)

  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePrints(showDelivered)

  const prints = data?.pages.flat() ?? []

  // Filter out Wiwi prints: TEMPORARY
  // const printsNoWiwi = prints.filter((print) => print.category.id !== 1)

  const filteredPrints = prints.filter((print) => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) {
      return true
    }

    return (
      print.image.number.toString().includes(query) ||
      print.image.filename.toLowerCase().includes(query) ||
      print.image.keywords?.some((keyword) =>
        keyword.toLowerCase().includes(query),
      ) ||
      print.category.name.toLowerCase().includes(query) ||
      print.printJobs.some(
        (job) =>
          job.person.facebook?.toLowerCase().includes(query) ||
          job.person.instagram?.toLowerCase().includes(query),
      )
    )
  })

  if (isPending) {
    return <SkeletonPrintsList />
  }

  if (isError) {
    return <p>Something went wrong.</p>
  }

  // Load more when user scrolls to the end of the page...
  // instead of checking the numbers of items in the array.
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

  return (
    <Masonry
      key={`${showDelivered}-${searchQuery}`}
      items={filteredPrints}
      render={({ data: print }) => <PrintImage print={print} />}
      columnWidth={150}
      columnGutter={8}
      rowGutter={8}
      itemKey={(print) => print.image.id}
    />
  )
}
