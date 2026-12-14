import { usePrintsSort } from "#/stores/usePrintsSort"
import { UserSquareIcon } from "@phosphor-icons/react"

export default function PrintsSortPerson() {
  const person = usePrintsSort((state) => state.person)
  const setPerson = usePrintsSort((state) => state.setPerson)

  return (
    <button
      onClick={() => setPerson(!person)}
      className={`${person ? "opacity-100" : "opacity-50"}
	    bg-primary hover:bg-primary/75 flex items-center justify-center gap-2 rounded-md px-2 py-2.5 transition-all duration-200 cursor-pointer`}
    >
      <UserSquareIcon weight="duotone" className="text-2xl" />
      <p className="font-medium">Person</p>
    </button>
  )
}
