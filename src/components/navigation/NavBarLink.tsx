import { Link } from "@tanstack/react-router"

type Props = {
  to: string
  label: string
}

export default function NavBarLink({ to, label }: Props) {
  return (
    <Link
      to={to}
      activeProps={{
        className: "text-primary border-primary",
      }}
      inactiveProps={{
        className: "border-foreground/0 hover:border-foreground/100",
      }}
      className="text-foreground text-2xl border-b-2 transition-all duration-200 cursor-pointer"
    >
      {label}
    </Link>
  )
}
