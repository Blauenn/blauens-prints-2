import { useEffect, useRef, useState } from "react"

type Props = {
  trigger: React.ReactNode
  children: React.ReactNode
  className?: string
}

export default function Popover({ trigger, children, className = "" }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const popoverRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div ref={popoverRef} className="relative flex transition-all duration-200">
      <div onClick={() => setIsOpen((prev) => !prev)} className="flex h-full">
        {trigger}
      </div>

      {isOpen && (
        <div className={`absolute left-0 top-full z-50 mt-2 ${className}`}>
          {children}
        </div>
      )}
    </div>
  )
}
