import { usePrintsSort } from "#/stores/usePrintsSort"
import { ClockIcon } from "@phosphor-icons/react"

export default function PrintsSortDateTaken() {
  const dateTaken = usePrintsSort((state) => state.dateTaken)
  const setDateTaken = usePrintsSort((state) => state.setDateTaken)

  return (
    <button
      onClick={() => setDateTaken(!dateTaken)}
      className={`${dateTaken ? "opacity-100" : "opacity-50"}
	    bg-primary hover:bg-primary/75 flex items-center justify-center gap-2 rounded-md px-2 py-2.5 transition-all duration-200 cursor-pointer`}
    >
      <ClockIcon weight="duotone" className="text-2xl" />
      <p className="font-medium">Date taken</p>
    </button>
  )
}
