import { usePrints } from "#/hooks/usePrints"
import { Masonry, useInfiniteLoader } from "masonic"
import { useCallback } from "react"
import PrintImage from "./PrintImage"
import { usePrintsStore } from "#/stores/usePrintsStore"
import SkeletonPrintsList from "./skeletons/SkeletonPrintsList"

export default function PrintsList() {
  const showDelivered = usePrintsStore((state) => state.showDelivered)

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
  const printsNoWiwi = prints.filter((print) => print.category.id !== 1)

  const loadMoreItems = useCallback(async () => {
    if (hasNextPage && !isFetchingNextPage) {
      await fetchNextPage()
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  const maybeLoadMore = useInfiniteLoader(loadMoreItems, {
    isItemLoaded: (index, items) => index < items.length,
    minimumBatchSize: 1,
    threshold: 16,
    totalItems: hasNextPage ? printsNoWiwi.length + 1 : printsNoWiwi.length,
  })

  if (isPending) {
    return <SkeletonPrintsList />
  }

  if (isError) {
    return <p>Something went wrong.</p>
  }

  return (
    <Masonry
      key={showDelivered ? "with-delivered" : "without-delivered"}
      items={printsNoWiwi}
      render={({ data: print }) => <PrintImage print={print} />}
      columnWidth={150}
      columnGutter={8}
      rowGutter={8}
      itemKey={(print) => print.image.id}
      onRender={maybeLoadMore}
    />
  )
}
