import { relations } from "drizzle-orm/relations"
import { categories, images, printJobs, people, printLabs } from "./schema"

export const imagesRelations = relations(images, ({ one, many }) => ({
  category: one(categories, {
    fields: [images.categoryId],
    references: [categories.id],
  }),
  printJobs: many(printJobs),
}))

export const categoriesRelations = relations(categories, ({ many }) => ({
  images: many(images),
}))

export const printJobsRelations = relations(printJobs, ({ one }) => ({
  image: one(images, {
    fields: [printJobs.imageId],
    references: [images.id],
  }),
  person_personId: one(people, {
    fields: [printJobs.personId],
    references: [people.id],
    relationName: "printJobs_personId_people_id",
  }),
  printLab: one(printLabs, {
    fields: [printJobs.printLabId],
    references: [printLabs.id],
  }),
  person_deliveredTo: one(people, {
    fields: [printJobs.deliveredTo],
    references: [people.id],
    relationName: "printJobs_deliveredTo_people_id",
  }),
}))

export const peopleRelations = relations(people, ({ many }) => ({
  printJobs_personId: many(printJobs, {
    relationName: "printJobs_personId_people_id",
  }),
  printJobs_deliveredTo: many(printJobs, {
    relationName: "printJobs_deliveredTo_people_id",
  }),
}))

export const printLabsRelations = relations(printLabs, ({ many }) => ({
  printJobs: many(printJobs),
}))
