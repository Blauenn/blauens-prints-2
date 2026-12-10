import { useQuery } from "@tanstack/react-query"

import { getPrintDetailsFn } from "#/data/prints.functions"

export function usePrintDetails(imageId: number) {
  return useQuery({
    queryKey: ["print-details", imageId],
    queryFn: () => getPrintDetailsFn({ data: imageId }),
    staleTime: 10 * 60 * 1000,
  })
}
