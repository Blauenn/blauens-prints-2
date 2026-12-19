import { useQuery } from "@tanstack/react-query"

import { printDetailsQueryOptions } from "#/data/prints.functions"

export function usePrintDetails(id: number) {
  return useQuery(printDetailsQueryOptions(id))
}
