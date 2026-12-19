import { CaretLeftIcon } from "@phosphor-icons/react"
import { useRouter, useRouterState } from "@tanstack/react-router"

type Props = {
  className?: string
  arrowOnly?: boolean
}

export default function ReturnButton({ className, arrowOnly = false }: Props) {
  // Router
  const router = useRouter()

  const returnTo = useRouterState({
    select: (state) => state.location.state.returnTo,
  })

  if (!returnTo) return null

  function handleReturn() {
    router.navigate({ to: returnTo })
  }

  return (
    <button
      onClick={handleReturn}
      className={`${className} flex items-center gap-3 font-semibold hover:text-primary transition-all duration-200 cursor-pointer`}
    >
      <CaretLeftIcon
        weight="bold"
        className={`${arrowOnly ? "text-3xl" : "text-2xl"}`}
      />
      {!arrowOnly && <p className="text-xl">Return</p>}
    </button>
  )
}
