import { asc, ne, sql, eq, desc } from "drizzle-orm"

import { db } from "#/db"
import { categories, images, people, printJobs, printLabs } from "#/db/schema"

export type PrintJobWithRelations = {
  printJob: typeof printJobs.$inferSelect
  person: {
    facebook: string | null
    instagram: string | null
  }
  printLab: {
    name: string
  } | null
}

export async function getPrints(page: number = 1) {
  const pageSize = 30
  const offset = (page - 1) * pageSize

  const printJobsWithRelations = sql<PrintJobWithRelations[]>`
    json_agg(
      json_build_object(
        'printJob', json_build_object(
          'id', ${printJobs.id},
          'imageId', ${printJobs.imageId},
          'personId', ${printJobs.personId},
          'printLabId', ${printJobs.printLabId},
          'size', ${printJobs.size},
          'paperType', ${printJobs.paperType},
          'sentToLabAt', ${printJobs.sentToLabAt},
          'receivedFromLabAt', ${printJobs.receivedFromLabAt},
          'deliveredAt', ${printJobs.deliveredAt}
        ),
        'person', json_build_object(
          'facebook', ${people.facebook},
          'instagram', ${people.instagram}
        ),
        'printLab', CASE
          WHEN ${printLabs.id} IS NOT NULL
          THEN json_build_object('name', ${printLabs.name})
          ELSE NULL
        END
      )
    )
  `

  return db
    .select({
      image: images,
      category: {
        name: categories.name,
      },
      printJobs: printJobsWithRelations,
    })
    .from(printJobs)
    .innerJoin(images, eq(printJobs.imageId, images.id))
    .innerJoin(categories, eq(images.categoryId, categories.id))
    .innerJoin(people, eq(printJobs.personId, people.id))
    .leftJoin(printLabs, eq(printJobs.printLabId, printLabs.id))
    .groupBy(images.id, categories.id)
    .orderBy(desc(images.datetimeOriginal), asc(images.id))
    .limit(pageSize)
    .offset(offset)
}
