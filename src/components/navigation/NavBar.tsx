import { Link } from "@tanstack/react-router"
import { ListIcon, XIcon } from "@phosphor-icons/react"
import { useState } from "react"
import NavBarLink from "./NavBarLink"

type NavBarLinksProps = {
  omitHome?: boolean
}

function NavBarLinks({ omitHome }: NavBarLinksProps) {
  return (
    <>
      {omitHome ?? <NavBarLink to="/" label="Home" />}
      <NavBarLink to="/prints" label="Prints" />
    </>
  )
}

export default function NavBar() {
  // Mobile menu
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-surface text-foreground w-full flex items-center justify-between p-8">
      <Link to="/" className="text-2xl font-black">
        Blauens Prints
      </Link>

      <div className="hidden md:flex items-center gap-6">
        <NavBarLinks omitHome />
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen)
        }}
        className="md:hidden bg-foreground rounded-md p-2 hover:bg-foreground/50 transition-all duration-200 cursor-pointer"
      >
        <ListIcon size={30} className="text-surface" />
      </button>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-100">
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-foreground/5"
          />

          {/* Menu drawer*/}
          <div className="absolute right-0 top-0 h-full w-3/4 bg-surface flex flex-col items-center justify-center gap-12 shadow-xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-10 right-8 bg-foreground hover:bg-foreground/50 p-2 rounded-md transition-all duration-200 cursor-pointer "
            >
              <XIcon size={30} weight="bold" className="text-surface" />
            </button>

            <NavBarLinks />
          </div>
        </div>
      )}
    </nav>
  )
}
