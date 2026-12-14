import Badge from "#/components/ui/Badge"
import { BookBookmarkIcon } from "@phosphor-icons/react"

type Props = {
  keywords: string[]
}

export default function ImageKeywords({ keywords }: Props) {
  return (
    <div className="w-full bg-surface text-foreground rounded-md shadow-md p-5">
      <div className="flex items-center gap-3 font-semibold opacity-50 mb-4">
        <BookBookmarkIcon className="text-xl" />
        <p className="text-sm">Keywords</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword, index) => (
          <Badge key={index} label={keyword} />
        ))}
      </div>
    </div>
  )
}
