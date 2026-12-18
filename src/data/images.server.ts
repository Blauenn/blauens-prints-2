import { db } from "#/db"
import { images } from "#/db/schema"
import { sql } from "drizzle-orm"

export async function getRecentlyAddedImages(amount: number = 30) {
  return db
    .select({
      id: images.id,
      imageUrl: images.imageUrl,
      thumbnailUrl: images.thumbnailUrl,
      width: images.width,
      height: images.height,
    })
    .from(images)
    .orderBy(sql`RANDOM()`)
    .limit(amount)
}
