import { copyrightSkip, photographerSkip } from "#/constants/search"
import type { PrintSummary } from "#/data/prints.server"

export function searchPrints(prints: PrintSummary[], query: string) {
  const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  const skipPhotographer = searchTerms.some((term) =>
    photographerSkip.some((skip) => term.includes(skip)),
  )

  const skipCopyright = searchTerms.some((term) =>
    copyrightSkip.some((skip) => term.includes(skip)),
  )

  if (searchTerms.length === 0) return prints

  return prints.filter((print) =>
    searchTerms.every(
      (term) =>
        print.category.name.toLowerCase().includes(term) ||
        print.image.number?.toString().includes(term) ||
        (!skipPhotographer &&
          print.image.photographer?.toLowerCase().includes(term)) ||
        (!skipCopyright &&
          print.image.copyright?.toLowerCase().includes(term)) ||
        print.image.filename.toLowerCase().includes(term) ||
        print.image.keywords?.some((keyword) =>
          keyword.toLowerCase().includes(term),
        ) ||
        print.printJobs.some(
          ({ person }) =>
            person.facebook?.toLowerCase().includes(term) ||
            person.instagram?.toLowerCase().includes(term),
        ),
    ),
  )
}
