import type { PrintSummary } from "#/data/prints.server"

export function mergePrints(...printGroups: PrintSummary[][]) {
  const uniquePrints = new Map(
    printGroups.flat().map((print) => [print.image.id, print]),
  )

  return [...uniquePrints.values()].sort((a, b) => {
    const dateA = a.image.datetimeOriginal
    const dateB = b.image.datetimeOriginal

    if (dateA === null && dateB !== null) return -1
    if (dateB === null && dateA !== null) return 1

    return String(dateB).localeCompare(String(dateA)) || a.image.id - b.image.id
  })
}
