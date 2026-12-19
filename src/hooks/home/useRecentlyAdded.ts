import { getRecentlyAddedImagesFn } from "#/data/images.functions"
import { useQuery } from "@tanstack/react-query"

export function useRecentlyAdded(amount: number = 30) {
  return useQuery({
    queryKey: ["recently-added", amount],
    queryFn: () => getRecentlyAddedImagesFn({ data: amount }),
    staleTime: 60 * 60 * 1000,
  })
}
