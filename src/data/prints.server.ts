import { asc, sql, eq, desc, isNull } from "drizzle-orm"

import { db } from "#/db"
import { categories, images, people, printJobs } from "#/db/schema"

// type PrintJobWithRelations = {
//   printJob: typeof printJobs.$inferSelect
//   person: {
//     facebook: string | null
//     instagram: string | null
//   }
//   printLab: {
//     name: string
//   } | null
// }

export type PrintSummary = {
  image: {
    id: number
    filename: string
    imageUrl: string
    thumbnailUrl: string | null
    width: number | null
    height: number | null
    number: number | null
  }
  category: {
    id: number
    name: string
  }
  printJobs: {
    printJob: {
      personId: number
      deliveredAt: string | null
    }
    person: {
      facebook: string | null
      instagram: string | null
    }
  }[]
}

export async function getPrints(page: number = 1, showDelivered: boolean) {
  const pageSize = 30
  const offset = (page - 1) * pageSize

  const printPeople = sql<PrintSummary["printJobs"]>`
      json_agg(
        json_build_object(
          'printJob', json_build_object(
            'personId', ${printJobs.personId},
            'deliveredAt', ${printJobs.deliveredAt}
          ),
          'person', json_build_object(
            'facebook', ${people.facebook},
            'instagram', ${people.instagram}
          )
        )
      )
    `

  return db
    .select({
      image: {
        id: images.id,
        filename: images.filename,
        imageUrl: images.imageUrl,
        thumbnailUrl: images.thumbnailUrl,
        width: images.width,
        height: images.height,
        number: images.number,
      },
      category: {
        id: categories.id,
        name: categories.name,
      },
      printJobs: printPeople,
    })
    .from(printJobs)
    .innerJoin(images, eq(printJobs.imageId, images.id))
    .innerJoin(categories, eq(images.categoryId, categories.id))
    .innerJoin(people, eq(printJobs.personId, people.id))
    .where(showDelivered ? undefined : isNull(printJobs.deliveredAt))
    .groupBy(images.id, categories.id)
    .orderBy(desc(images.datetimeOriginal), asc(images.id))
    .limit(pageSize)
    .offset(offset)
}
