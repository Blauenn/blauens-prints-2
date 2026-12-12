import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"

import { getPrintDetails, getPrints } from "./prints.server"

export const getPrintsFn = createServerFn({
  method: "GET",
})
  .validator(
    z.object({
      page: z.number().int().min(1).default(1),
      existingIds: z.array(z.number().int()).default([]),
      searchQuery: z.string().default(""),
      showDelivered: z.boolean().default(false),
      oldestFirst: z.boolean().default(false),
    }),
  )
  .handler(({ data }) =>
    getPrints(
      data.page,
      data.existingIds,
      data.searchQuery,
      data.showDelivered,
      data.oldestFirst,
    ),
  )

export const getPrintDetailsFn = createServerFn({
  method: "GET",
})
  .validator(z.number().int().positive())
  .handler(({ data }) => getPrintDetails(data))
