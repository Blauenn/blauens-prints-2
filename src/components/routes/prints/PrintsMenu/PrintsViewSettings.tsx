import CheckboxField from "#/components/ui/field/CheckboxField"
import Popover from "#/components/ui/Popover"
import { usePrintsView } from "#/stores/usePrintsView"
import { EyeIcon } from "@phosphor-icons/react"

type Props = {
  className?: string
}

export default function PrintsViewSettings({ className }: Props) {
  const showDelivered = usePrintsView((state) => state.showDelivered)
  const dimDelivered = usePrintsView((state) => state.dimDelivered)
  const imageOnly = usePrintsView((state) => state.imageOnly)

  const setShowDelivered = usePrintsView((state) => state.setShowDelivered)
  const setDimDelivered = usePrintsView((state) => state.setDimDelivered)
  const setImageOnly = usePrintsView((state) => state.setImageOnly)

  return (
    <Popover
      trigger={
        <button type="button" className={className}>
          <EyeIcon weight="bold" className="text-lg" />
          <p className="hidden lg:block">View</p>
        </button>
      }
      className="mt-4 w-64 bg-surface text-foreground rounded-md shadow-sm shadow-foreground/10 p-6"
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
          label="Dim delivered"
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
