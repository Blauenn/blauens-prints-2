import type { Icon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"

type Props = {
  to: string
  icon: Icon
  label: string
}

export default function NavBarLink({ to, icon: Icon, label }: Props) {
  return (
    <Link
      to={to}
      activeProps={{
        className: "bg-primary text-foreground",
      }}
      inactiveProps={{
        className:
          "bg-foreground text-surface hover:bg-primary hover:text-foreground",
      }}
      className="w-full flex items-center justify-center gap-3 rounded-md px-4 py-2.5 transition-all duration-200 cursor-pointer"
    >
      <Icon weight="duotone" className="text-2xl mb-px" />
      <p className="text-lg font-semibold">{label}</p>
    </Link>
  )
}
