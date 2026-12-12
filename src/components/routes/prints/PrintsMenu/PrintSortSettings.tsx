import CheckboxField from "#/components/ui/field/CheckboxField"
import Popover from "#/components/ui/Popover"
import { usePrintsStore } from "#/stores/usePrintsStore"
import { SortAscendingIcon } from "@phosphor-icons/react"
type Props = {
  className?: string
}

export default function PrintSortSettings({ className }: Props) {
  const sortOldestFirst = usePrintsStore((state) => state.sortOldestFirst)
  const setSortOldestFirst = usePrintsStore((state) => state.setSortOldestFirst)

  return (
    <Popover
      trigger={
        <button
          type="button"
          onClick={() => console.log("Sort")}
          className={className}
        >
          <SortAscendingIcon weight="bold" className="text-xl" />
          <p className="hidden md:block">Sort</p>
        </button>
      }
      className="w-64 bg-surface text-foreground rounded-md p-6 shadow-lg"
    >
      <div className="flex items-center gap-4 mb-4">
        <SortAscendingIcon weight="bold" className="text-2xl" />
        <p className="text-xl font-bold">Sort settings</p>
      </div>

      {/* Oldest image first */}
      <CheckboxField
        label="Oldest images first"
        checked={sortOldestFirst}
        onChange={setSortOldestFirst}
      />
    </Popover>
  )
}
