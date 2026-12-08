type Props = {
  value: string
  setValue: (value: string) => void
  placeholder?: string
  className?: string
}

export default function InputField({
  value,
  setValue,
  placeholder = "",
  className = "",
}: Props) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className={`w-full border border-surface/25 bg-foreground rounded-md px-4 py-2 ${className}`}
    />
  )
}
