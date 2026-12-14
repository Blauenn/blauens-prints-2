import { Link, useRouterState } from "@tanstack/react-router"
import { ListIcon, XIcon } from "@phosphor-icons/react"
import { useEffect, useState } from "react"
import NavBarLink from "./NavBarLink"
import PrintsSearchBar from "../routes/prints/PrintsSearchBar"

function NavBarLinks() {
  return (
    <>
      <NavBarLink to="/" label="Home" />
      <NavBarLink to="/prints" label="Prints" />
    </>
  )
}

export default function NavBar() {
  const search = useRouterState({
    select: (state) => state.location.search.search,
  })

  // Mobile menu
  const [isOpen, setIsOpen] = useState(false)

  // Scrolling
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <nav
      className={`fixed z-100 ${
        isScrolled
          ? "bg-surface text-foreground"
          : "bg-transparent text-surface"
      } w-full flex items-center justify-between p-8 transition-all duration-500 ease-out`}
    >
      <Link to="/" className="text-2xl font-black">
        Blauens Prints
      </Link>

      <div className="hidden md:block">
        <PrintsSearchBar
          initialValue={search ?? ""}
          invertColors={!isScrolled}
        />
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen)
        }}
        className={`md:hidden ${
          !isScrolled
            ? "bg-surface hover:bg-surface/50 text-foreground"
            : "bg-foreground hover:bg-foreground/50 text-surface"
        } rounded-md p-2 transition-all duration-200 cursor-pointer`}
      >
        <ListIcon size={30} />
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
