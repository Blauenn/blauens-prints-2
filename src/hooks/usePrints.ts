import { useInfiniteQuery } from "@tanstack/react-query"

import { getPrintsFn } from "#/data/prints.functions"

export function usePrints(showDelivered: boolean) {
  return useInfiniteQuery({
    queryKey: ["prints", showDelivered],
    queryFn: ({ pageParam }) =>
      getPrintsFn({ data: { page: pageParam, showDelivered } }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 30 ? allPages.length + 1 : undefined
    },
    staleTime: 5 * 60 * 1000,
  })
}
