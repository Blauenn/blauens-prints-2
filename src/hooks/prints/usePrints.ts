import { useInfiniteQuery } from "@tanstack/react-query"

import { getPrintsFn } from "#/data/prints.functions"

export function usePrints(
  existingIds: number[],
  searchQuery: string,
  showDelivered: boolean,
  sortBy: string[],
  descending: boolean,
) {
  return useInfiniteQuery({
    queryKey: [
      "prints",
      searchQuery.trim() ? existingIds : [],
      searchQuery,
      showDelivered,
      sortBy,
      descending,
    ],
    queryFn: ({ pageParam }) =>
      getPrintsFn({
        data: {
          page: pageParam,
          existingIds,
          searchQuery,
          showDelivered,
          sortBy,
          descending,
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 30 ? allPages.length + 1 : undefined
    },
    staleTime: 5 * 60 * 1000,
  })
}
