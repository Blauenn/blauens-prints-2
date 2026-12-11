import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"
import type { PrintSummary } from "#/data/prints.server"

export function useDiscoveredPrintsSync(
  prints: PrintSummary[],
  searchQuery: string,
  showDelivered: boolean,
) {
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!searchQuery.trim() || prints.length === 0) return

    queryClient.setQueryData<PrintSummary[]>(
      ["discovered-prints", showDelivered],
      (old = []) => {
        const uniquePrints = new Map(
          [...old, ...prints].map((print) => [print.image.id, print]),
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
  }, [prints, searchQuery, showDelivered, queryClient])
}
