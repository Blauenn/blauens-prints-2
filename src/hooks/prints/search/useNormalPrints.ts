import { useInfiniteQuery } from "@tanstack/react-query"
import { getPrintsFn } from "@/data/prints.functions"

export function useNormalPrints(
  showDelivered: boolean,
  sortBy: string[],
  descending: boolean,
) {
  return useInfiniteQuery({
    queryKey: ["prints", [], "", showDelivered, sortBy, descending],
    queryFn: ({ pageParam }) =>
      getPrintsFn({
        data: {
          page: pageParam,
          existingIds: [],
          searchQuery: "",
          showDelivered,
          sortBy,
          descending,
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === 30 ? allPages.length + 1 : undefined,
    enabled: false,
    staleTime: 5 * 60 * 1000,
  })
}
