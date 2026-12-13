import Popover from "#/components/ui/Popover"
import { usePrintsSort } from "#/stores/usePrintsSort"
import {
  ClockIcon,
  SortAscendingIcon,
  SortDescendingIcon,
} from "@phosphor-icons/react"
type Props = {
  className?: string
}

export default function PrintSortSettings({ className }: Props) {
  const descending = usePrintsSort((state) => state.descending)
  const setDescending = usePrintsSort((state) => state.setDescending)

  const dateTaken = usePrintsSort((state) => state.dateTaken)
  const setDateTaken = usePrintsSort((state) => state.setDateTaken)

  return (
    <Popover
      trigger={
        <button type="button" className={className}>
          <SortAscendingIcon weight="bold" className="text-xl" />
          <p className="hidden md:block">Sort</p>
        </button>
      }
      className="w-64 bg-surface text-foreground rounded-md p-6 shadow-lg"
    >
      <div className="w-full flex items-center gap-5 mb-4">
        {/* Ascending or descending */}
        <button
          onClick={() => setDescending(!descending)}
          className="basis-[15%] bg-primary hover:bg-primary/75 w-full h-auto flex items-center justify-center gap-3 rounded-md px-2 py-2.5 transition-all duration-200 cursor-pointer"
        >
          {!descending ? (
            <>
              <SortAscendingIcon weight="bold" className="text-2xl" />
            </>
          ) : (
            <>
              <SortDescendingIcon weight="bold" className="text-2xl" />
            </>
          )}
        </button>
        <p className="basis-[85%] text-xl font-bold">Sort settings</p>
      </div>

      {/* Date taken */}
      <button
        onClick={() => setDateTaken(!dateTaken)}
        className={`${dateTaken ? "opacity-100" : "opacity-50"}
	    bg-primary hover:bg-primary/75 w-full flex items-center justify-center gap-3 rounded-md px-2 py-2.5 transition-all duration-200 cursor-pointer`}
      >
        <ClockIcon weight="duotone" className="text-2xl" />
        <p className="font-medium">Date taken</p>
      </button>
    </Popover>
  )
}
