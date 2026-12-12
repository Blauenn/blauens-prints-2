import type { PrintSummary } from "#/data/prints.server"

export function mergePrints(...printGroups: PrintSummary[][]) {
  const uniquePrints = new Map(
    printGroups.flat().map((print) => [print.image.id, print]),
  )

  return [...uniquePrints.values()]
}
