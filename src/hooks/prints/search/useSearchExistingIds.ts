import type { PrintSummary } from "#/data/prints.server"
import { useEffect, useState } from "react"

export function useSearchExistingIds(
  searchQuery: string,
  showDelivered: boolean,
  normalPrintIds: number[],
  discoveredPrints: PrintSummary[],
) {
  const [searchExistingIds, setSearchExistingIds] = useState<number[]>([])

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchExistingIds([])
      return
    }

    setSearchExistingIds([
      ...new Set([
        ...normalPrintIds,
        ...discoveredPrints.map((print) => print.image.id),
      ]),
    ])
  }, [searchQuery, showDelivered])

  return searchExistingIds
}
