import { usePrints } from "#/hooks/usePrints"
import { Masonry } from "masonic"
import { useEffect, useState } from "react"
import PrintImage from "./PrintImage"
import { usePrintsStore } from "#/stores/usePrintsStore"
import SkeletonPrintsList from "./skeletons/SkeletonPrintsList"
import { usePrintsSearch } from "#/stores/usePrintsSearch"
import { useQueryClient, type InfiniteData } from "@tanstack/react-query"
import { useDiscoveredPrints } from "#/hooks/useDiscoveredPrints"
import { useNormalPrintIds } from "#/hooks/useNormalPrintIds"
import { useDebounce } from "#/hooks/useDebounce"
import type { PrintSummary } from "#/data/prints.server"

export default function PrintsList() {
  const showDelivered = usePrintsStore((state) => state.showDelivered)
  const searchQuery = usePrintsSearch((state) => state.searchQuery)
  const debouncedSearchQuery = useDebounce(searchQuery, 400)

  const queryClient = useQueryClient()
  const { data: discoveredPrints = [] } = useDiscoveredPrints(showDelivered)
  const { data: normalPrintIds = [] } = useNormalPrintIds(showDelivered)

  // If the pagination has reached the prints that's discovered by searched...
  // that print will be removed from discoveredPrints.
  // This is to reduce the size of the request sent by the client.
  const [searchExistingIds, setSearchExistingIds] = useState<number[]>([])
  useEffect(() => {
    if (!debouncedSearchQuery.trim()) {
      setSearchExistingIds([])
      return
    }

    setSearchExistingIds([
      ...new Set([
        ...normalPrintIds,
        ...discoveredPrints.map((print) => print.image.id),
      ]),
    ])
  }, [debouncedSearchQuery, showDelivered])

  // If the user has not searched, the fetch just goes normally.

  // If the user has searched, and found prints, those found prints will now be in allPrints...
  // (the main list that's displayed). And those found prints will be added to discoveredPrints,
  // when the user scrolls down to request more prints or search onces more...
  // the discovered/searched prints will not be sent back again. (Excluded when doing DB query.).

  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePrints(searchExistingIds, debouncedSearchQuery, showDelivered)

  // Searched prints
  useEffect(() => {
    if (!debouncedSearchQuery.trim() || !data) return

    const searchResults = data.pages.flat()

    queryClient.setQueryData<typeof prints>(
      ["discovered-prints", showDelivered],
      (old = []) => {
        const uniquePrints = new Map(
          [...old, ...searchResults].map((print) => [print.image.id, print]),
        )

        return [...uniquePrints.values()].sort((a, b) => {
          const dateA = a.image.datetimeOriginal
          const dateB = b.image.datetimeOriginal

          if (dateA === null && dateB !== null) return -1
          if (dateB === null && dateA !== null) return 1

          return (
            String(dateB).localeCompare(String(dateA)) ||
            a.image.id - b.image.id
          )
        })
      },
    )
  }, [data, debouncedSearchQuery, showDelivered, queryClient])

  // All prints
  const prints = data?.pages.flat() ?? []

  // Track normally fetched print IDs
  useEffect(() => {
    if (debouncedSearchQuery.trim() || !data) return

    const fetchedIds = data.pages.flat().map((print) => print.image.id)

    queryClient.setQueryData<number[]>(
      ["normal-print-ids", showDelivered],
      (old = []) => [...new Set([...old, ...fetchedIds])],
    )
  }, [data, debouncedSearchQuery, showDelivered, queryClient])

  const query = debouncedSearchQuery.trim().toLowerCase()

  const normalPrints =
    queryClient
      .getQueryData<InfiniteData<PrintSummary[]>>([
        "prints",
        [],
        "",
        showDelivered,
      ])
      ?.pages.flat() ?? []

  const matchingDiscoveredPrints = [
    ...discoveredPrints,
    ...normalPrints,
    ...prints,
  ].filter((print) => {
    return (
      print.image.number?.toString().includes(query) ||
      print.image.filename.toLowerCase().includes(query) ||
      print.image.keywords?.some((keyword) =>
        keyword.toLowerCase().includes(query),
      ) ||
      print.category.name.toLowerCase().includes(query) ||
      print.printJobs.some(
        ({ person }) =>
          person.facebook?.toLowerCase().includes(query) ||
          person.instagram?.toLowerCase().includes(query),
      )
    )
  })

  // All prints, with searched items
  const allPrints = [
    ...new Map(
      [...matchingDiscoveredPrints, ...prints].map((print) => [
        print.image.id,
        print,
      ]),
    ).values(),
  ]

  const sortedPrints = allPrints.sort((a, b) => {
    const dateA = a.image.datetimeOriginal
    const dateB = b.image.datetimeOriginal

    if (dateA === null && dateB !== null) return -1
    if (dateB === null && dateA !== null) return 1

    return String(dateB).localeCompare(String(dateA)) || a.image.id - b.image.id
  })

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

  // HTML

  if (isPending) {
    return <SkeletonPrintsList />
  }

  if (isError) {
    return <p>Something went wrong.</p>
  }

  return (
    <Masonry
      key={`${showDelivered}-${debouncedSearchQuery}`}
      items={sortedPrints}
      render={({ data: print }) => <PrintImage print={print} />}
      columnWidth={152}
      columnGutter={8}
      rowGutter={8}
      itemKey={(print) => print.image.id}
    />
  )
}
