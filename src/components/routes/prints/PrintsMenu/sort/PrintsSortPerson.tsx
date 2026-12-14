import { usePrintsSort } from "#/stores/usePrintsSort"
import { UserSquareIcon } from "@phosphor-icons/react"

export default function PrintsSortPerson() {
  const person = usePrintsSort((state) => state.person)
  const setPerson = usePrintsSort((state) => state.setPerson)

  return (
    <button
      onClick={() => setPerson(!person)}
      className={`${person ? "opacity-100" : "opacity-50"}
	    bg-primary hover:bg-primary/75 flex items-center justify-center gap-2 rounded-md p-2.5 transition-all duration-200 cursor-pointer`}
    >
      <UserSquareIcon weight="duotone" className="text-xl" />
      <p className="text-sm font-medium">Person</p>
    </button>
  )
}
