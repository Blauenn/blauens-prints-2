import type { ReactNode } from "react"

type Props = {
  icon: ReactNode
  label: string
  children: ReactNode
}

export default function DetailLineStacked({ icon, label, children }: Props) {
  return (
    <div>
      <div className="flex items-center gap-3 font-semibold mb-2 opacity-50">
        {icon}
        <p>{label}</p>
      </div>

      <div className="opacity-80">{children}</div>
    </div>
  )
}
