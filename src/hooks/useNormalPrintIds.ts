import { useQuery } from "@tanstack/react-query"

export function useNormalPrintIds(showDelivered: boolean) {
  return useQuery<number[]>({
    queryKey: ["normal-print-ids", showDelivered],
    queryFn: async () => [],
    initialData: [],
    staleTime: Infinity,
  })
}
