import { useInfiniteQuery } from "@tanstack/react-query"

import { getPrintsFn } from "#/data/prints.functions"

export function usePrints(
  existingIds: number[],
  searchQuery: string,
  showDelivered: boolean,
  oldestFirst: boolean = false,
) {
  return useInfiniteQuery({
    queryKey: [
      "prints",
      searchQuery.trim() ? existingIds : [],
      searchQuery,
      showDelivered,
      oldestFirst,
    ],
    queryFn: ({ pageParam }) =>
      getPrintsFn({
        data: {
          page: pageParam,
          existingIds,
          searchQuery,
          showDelivered,
          oldestFirst,
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 30 ? allPages.length + 1 : undefined
    },
    staleTime: 5 * 60 * 1000,
  })
}
