import { XIcon } from "@phosphor-icons/react"
import NavBarLinks from "./NavBarLinks"
import type React from "react"
import type { SetStateAction } from "react"

type Props = {
  setIsOpen: React.Dispatch<SetStateAction<boolean>>
}

export default function NavBarMobileDrawer({ setIsOpen }: Props) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className="md:hidden fixed inset-0 z-100 bg-foreground/10 backdrop-blur-sm"
      />

      {/* Mobile side drawer */}
      <div className="md:hidden fixed right-0 top-0 z-101 h-full w-3/5 bg-surface flex flex-col items-center justify-center gap-4 shadow-xl px-8">
        <p className="text-foreground font-semibold opacity-50 mb-2">
          Navigate to other pages...
        </p>
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-10 right-8 bg-foreground hover:bg-foreground/50 p-2 rounded-md transition-all duration-200 cursor-pointer"
        >
          <XIcon weight="bold" className="text-surface text-2xl" />
        </button>

        <NavBarLinks />
      </div>
    </>
  )
}
