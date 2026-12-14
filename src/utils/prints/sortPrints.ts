import type { PrintSummary } from "#/data/prints.server"

export const getLowestHandle = (print: PrintSummary) =>
  print.printJobs
    .flatMap((job) => [job.person.facebook, job.person.instagram])
    .filter((handle): handle is string => handle !== null)
    .sort((a, b) => a.localeCompare(b))[0] ?? ""
