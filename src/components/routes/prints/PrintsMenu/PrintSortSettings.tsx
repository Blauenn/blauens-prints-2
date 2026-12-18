import Popover from "#/components/ui/Popover"
import { usePrintsSort } from "#/stores/usePrintsSort"
import { SortAscendingIcon, SortDescendingIcon } from "@phosphor-icons/react"
import PrintsSortDateTaken from "./sort/PrintsSortDateTaken"
import PrintsSortPerson from "./sort/PrintsSortPerson"

type Props = {
  className?: string
}

export default function PrintSortSettings({ className }: Props) {
  const descending = usePrintsSort((state) => state.descending)
  const setDescending = usePrintsSort((state) => state.setDescending)

  const sortByDateTaken = usePrintsSort((state) => state.dateTaken)
  const sortByPerson = usePrintsSort((state) => state.person)

  return (
    <Popover
      trigger={
        <button type="button" className={className}>
          {!descending ? (
            <SortAscendingIcon weight="bold" className="text-lg" />
          ) : (
            <SortDescendingIcon weight="bold" className="text-lg" />
          )}
          <p className="hidden lg:block">Sort</p>
        </button>
      }
      className="mt-4 w-64 bg-surface text-foreground rounded-md shadow-sm shadow-foreground/10 p-6"
    >
      <div className="w-full flex items-center gap-5 mb-4">
        {/* Ascending or descending */}
        <button
          disabled={!sortByDateTaken && !sortByPerson}
          onClick={() => setDescending(!descending)}
          className={`${
            sortByDateTaken || sortByPerson
              ? "hover:bg-primary/75 cursor-pointer"
              : "opacity-25 cursor-default"
          }
	      basis-[15%] bg-primary w-full h-auto flex items-center justify-center gap-3 rounded-md px-2 py-2.5 transition-all duration-200`}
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

      {/* Sort by */}
      <div className="flex flex-col gap-2">
        {/* Date taken */}
        <PrintsSortDateTaken />

        {/* Person */}
        <PrintsSortPerson />
      </div>
    </Popover>
  )
}
