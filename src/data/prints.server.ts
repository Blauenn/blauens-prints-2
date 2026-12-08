import { eq } from "drizzle-orm"

import { db } from "#/db"
import { printJobs, images, people, printLabs } from "#/db/schema"

export async function getPrints() {
  return db
    .select({
      printJob: printJobs,
      image: images,
      person: {
        facebook: people.facebook,
        instagram: people.instagram,
      },
      printLab: {
        name: printLabs.name,
      },
    })
    .from(printJobs)
    .innerJoin(images, eq(printJobs.imageId, images.id))
    .innerJoin(people, eq(printJobs.personId, people.id))
    .leftJoin(printLabs, eq(printJobs.printLabId, printLabs.id))
}

type PrintRows = Awaited<ReturnType<typeof getPrints>>
type PrintRow = PrintRows[number]

export function groupPrintsByImage(prints: PrintRows) {
  const grouped = new Map<
    number,
    {
      image: PrintRow["image"]
      printJobs: {
        printJob: PrintRow["printJob"]
        person: PrintRow["person"]
        printLab: PrintRow["printLab"]
      }[]
    }
  >()

  for (const print of prints) {
    const imageId = print.image.id

    const existing = grouped.get(imageId)

    if (existing) {
      existing.printJobs.push({
        printJob: print.printJob,
        person: print.person,
        printLab: print.printLab,
      })
    } else {
      grouped.set(imageId, {
        image: print.image,
        printJobs: [
          {
            printJob: print.printJob,
            person: print.person,
            printLab: print.printLab,
          },
        ],
      })
    }
  }

  return Array.from(grouped.values())
}
