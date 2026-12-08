import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"

import { getPrints } from "./prints.server"

export const getPrintsFn = createServerFn({
  method: "GET",
})
  .validator(
    z.object({
      page: z.number().int().min(1).default(1),
      showDelivered: z.boolean().default(false),
    }),
  )
  .handler(({ data }) => getPrints(data.page, data.showDelivered))
