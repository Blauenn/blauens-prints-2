import { useInfiniteQuery } from "@tanstack/react-query"
import { getPrintsFn } from "@/data/prints.functions"

export function useNormalPrints(showDelivered: boolean) {
  return useInfiniteQuery({
    queryKey: ["prints", [], "", showDelivered],
    queryFn: ({ pageParam }) =>
      getPrintsFn({
        data: {
          page: pageParam,
          existingIds: [],
          searchQuery: "",
          showDelivered,
        },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === 30 ? allPages.length + 1 : undefined,
    enabled: false,
    staleTime: 5 * 60 * 1000,
  })
}
