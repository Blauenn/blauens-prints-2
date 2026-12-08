import { useQuery } from "@tanstack/react-query"

import { getPrintsFn } from "#/data/prints.functions"

export function usePrints() {
  return useQuery({
    queryKey: ["prints"],
    queryFn: () => getPrintsFn(),
    staleTime: 5 * 60 * 1000,
  })
}
