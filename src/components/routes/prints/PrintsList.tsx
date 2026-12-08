import { usePrints } from "#/hooks/usePrints"
import { Masonry } from "masonic"
import { useCallback } from "react"
import PrintImage from "./PrintImage"

export default function PrintsList() {
  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePrints()

  const prints = data?.pages.flat() ?? []

  if (isPending) {
    return <p>Loading prints...</p>
  }

  if (isError) {
    return <p>Something went wrong.</p>
  }

  const handleRender = useCallback(
    (_startIndex: number, stopIndex: number) => {
      if (
        stopIndex >= prints.length - 1 &&
        hasNextPage &&
        !isFetchingNextPage
      ) {
        fetchNextPage()
      }
    },
    [prints.length, hasNextPage, isFetchingNextPage, fetchNextPage],
  )

  // Filter out Wiwi prints: TEMPORARY
  const printsNoWiwi = prints.filter((print) => print.category.id !== 1)

  return (
    <Masonry
      // items={prints}
      items={printsNoWiwi}
      render={({ data: print }) => <PrintImage print={print} />}
      columnWidth={150}
      columnGutter={8}
      rowGutter={8}
      itemKey={(print) => print.image.id}
      onRender={handleRender}
    />
  )
}
