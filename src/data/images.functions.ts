import { createServerFn } from "@tanstack/react-start"
import { getRecentlyAddedImages } from "./images.server"

export const getRecentlyAddedImagesFn = createServerFn({
  method: "GET",
})
  .validator((amount: number) => amount)
  .handler(async ({ data }) => {
    return getRecentlyAddedImages(data)
  })
