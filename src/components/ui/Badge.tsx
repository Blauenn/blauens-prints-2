type Props = {
  label: string
  className?: string
}

export default function Badge({ label, className }: Props) {
  return (
    <div
      className={`bg-foreground text-primary rounded-md px-2.5 py-1 ${className}`}
    >
      <p className="text-sm font-semibold">{label}</p>
    </div>
  )
}
