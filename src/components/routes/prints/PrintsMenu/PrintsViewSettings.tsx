import CheckboxField from "#/components/ui/field/CheckboxField"
import Popover from "#/components/ui/Popover"
import { usePrintsStore } from "#/stores/usePrintsStore"
import { EyeIcon } from "@phosphor-icons/react"

type Props = {
  className?: string
}

export default function PrintsViewSettings({ className }: Props) {
  const showDelivered = usePrintsStore((state) => state.showDelivered)
  const dimDelivered = usePrintsStore((state) => state.dimDelivered)
  const imageOnly = usePrintsStore((state) => state.imageOnly)

  const setShowDelivered = usePrintsStore((state) => state.setShowDelivered)
  const setDimDelivered = usePrintsStore((state) => state.setDimDelivered)
  const setImageOnly = usePrintsStore((state) => state.setImageOnly)

  return (
    <Popover
      trigger={
        <button type="button" className={className}>
          <EyeIcon weight="bold" className="text-xl" />
          <p className="hidden md:block">View</p>
        </button>
      }
      className="w-64 bg-surface text-foreground rounded-md p-6 shadow-lg"
    >
      <div className="flex items-center gap-4 mb-4">
        <EyeIcon weight="bold" className="text-2xl" />
        <p className="text-xl font-bold">View settings</p>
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
          className="ml-2 mb-2"
        />

        {/* Show names*/}
        <CheckboxField
          label="Image only"
          checked={imageOnly}
          onChange={setImageOnly}
        />
      </div>
    </Popover>
  )
}
