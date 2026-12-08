import { createServerFn } from "@tanstack/react-start"

import { getPrints, groupPrintsByImage } from "./prints.server"

// Fetch all print jobs, join images
// Group by image
export const getPrintsFn = createServerFn({
  method: "GET",
}).handler(async () => {
  const prints = await getPrints()

  return groupPrintsByImage(prints)
})
