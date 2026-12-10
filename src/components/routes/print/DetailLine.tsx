import type { ReactNode } from "react"

type Props = {
  icon: ReactNode
  label: string
  value: ReactNode
  className?: string
}

export default function DetailLine({
  icon,
  label,
  value,
  className = "",
}: Props) {
  return (
    <div
      className={`flex items-center justify-between gap-4 font-semibold ${className}`}
    >
      <div className="md:basis-1/2 flex items-center gap-3 opacity-50">
        {icon}
        <p className="text-sm">{label}</p>
      </div>
      <p className="md:basis-1/2 text-sm text-end opacity-80">{value}</p>
    </div>
  )
}
