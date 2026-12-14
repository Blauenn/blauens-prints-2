import { MagnifyingGlassIcon } from "@phosphor-icons/react"

import type { ReactNode } from "react"

type Props = {
  value: string
  setValue: (value: string) => void
  placeholder?: string
  name?: string
  className?: string
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
  children?: ReactNode
}

export default function InputField({
  value,
  setValue,
  placeholder = "",
  name = "",
  className = "",
  onKeyDown,
  children,
}: Props) {
  return (
    <div
      className={`group w-full flex items-center gap-4 border border-surface/25 bg-foreground text-surface rounded-md px-4 py-2 focus-within:border-primary/75 ${className} transition-all duration-200`}
    >
      <MagnifyingGlassIcon
        weight="bold"
        className="text-xl group-focus-within:text-primary transition-all duration-200"
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        name={name}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        className="peer w-full border-none outline-none focus:ring-0"
      />
      {children}
    </div>
  )
}
