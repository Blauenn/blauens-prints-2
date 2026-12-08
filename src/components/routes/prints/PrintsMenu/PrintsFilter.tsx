import CheckboxField from "#/components/ui/field/CheckboxField"
import Popover from "#/components/ui/Popover"
import { usePrintsStore } from "#/stores/usePrintsStore"
import { SlidersIcon } from "@phosphor-icons/react"

type Props = {
  className?: string
}

export default function PrintsFilter({ className }: Props) {
  const showDelivered = usePrintsStore((state) => state.showDelivered)
  const dimDelivered = usePrintsStore((state) => state.dimDelivered)

  const setShowDelivered = usePrintsStore((state) => state.setShowDelivered)
  const setDimDelivered = usePrintsStore((state) => state.setDimDelivered)

  return (
    <Popover
      trigger={
        <button type="button" className={className}>
          <SlidersIcon weight="bold" className="text-xl" />
          <p className="hidden md:block">Filters</p>
        </button>
      }
      className="w-64 bg-surface text-foreground rounded-md p-6 shadow-lg"
    >
      <div className="flex items-center gap-4 mb-4">
        <SlidersIcon weight="bold" className="text-2xl" />
        <p className="text-2xl font-bold">Filters</p>
      </div>

      <div className="flex flex-col gap-3">
        {/* Show delivered */}
        <CheckboxField
          label="Show delivered"
          checked={showDelivered}
          onChange={setShowDelivered}
        />

        {/* Dim delivered */}
        <CheckboxField
          label="Slightly dim delivered"
          checked={dimDelivered}
          onChange={setDimDelivered}
          disabled={!showDelivered}
        />
      </div>
    </Popover>
  )
}
