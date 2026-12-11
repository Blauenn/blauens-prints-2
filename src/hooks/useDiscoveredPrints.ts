import type { PrintSummary } from "#/data/prints.server"
import { useQuery } from "@tanstack/react-query"

export function useDiscoveredPrints(showDelivered: boolean) {
  return useQuery<PrintSummary[]>({
    queryKey: ["discovered-prints", showDelivered],
    queryFn: async () => [],
    initialData: [],
    staleTime: Infinity,
  })
}
