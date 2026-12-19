import { SmileySadIcon } from "@phosphor-icons/react"

export default function PrintsNotFound() {
  return (
    <div className="min-h-32 flex items-center justify-center opacity-50">
      <div className="flex flex-col items-center gap-4">
        <SmileySadIcon size={80} weight="duotone" />
        <p className="text-lg text-center font-semibold">
          No items matched your search
        </p>
      </div>
    </div>
  )
}
