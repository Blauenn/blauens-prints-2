import { asc, sql, eq, desc, isNull } from "drizzle-orm"

import { db } from "#/db"
import { categories, images, people, printJobs, printLabs } from "#/db/schema"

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
        keywords: images.keywords,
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

export type PrintJobDetails = {
  printJob: typeof printJobs.$inferSelect
  person: typeof people.$inferSelect
  printLab: typeof printLabs.$inferSelect | null
}

export async function getPrintDetails(imageId: number) {
  const printJobsWithRelations = sql<PrintJobDetails[]>`
    json_agg(
      json_build_object(
        'printJob', json_build_object(
          'id', ${printJobs.id},
          'printLabId', ${printJobs.printLabId},
          'size', ${printJobs.size},
          'paperType', ${printJobs.paperType},
          'sentToLabAt', ${printJobs.sentToLabAt},
          'receivedFromLabAt', ${printJobs.receivedFromLabAt},
          'deliveredAt', ${printJobs.deliveredAt}
        ),
        'person', json_build_object(
          'id', ${people.id},
          'facebook', ${people.facebook},
          'facebookHandle', ${people.facebookHandle},
          'instagram', ${people.instagram}
        ),
        'printLab', CASE
          WHEN ${printLabs.id} IS NOT NULL
          THEN to_jsonb(${printLabs})
          ELSE NULL
        END
      )
    )
  `

  const [result] = await db
    .select({
      image: images,
      printJobs: printJobsWithRelations,
    })
    .from(printJobs)
    .innerJoin(images, eq(printJobs.imageId, images.id))
    .innerJoin(people, eq(printJobs.personId, people.id))
    .leftJoin(printLabs, eq(printJobs.printLabId, printLabs.id))
    .where(eq(printJobs.imageId, imageId))
    .groupBy(images.id)

  if (!result) return null

  return {
    image: {
      ...result.image,
    },
    printJobs: result.printJobs,
  }
}
