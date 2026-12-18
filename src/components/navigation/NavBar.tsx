import { useRouterState } from "@tanstack/react-router"
import {
  GearIcon,
  HeartIcon,
  HouseIcon,
  PrinterIcon,
  XIcon,
} from "@phosphor-icons/react"
import { useEffect, useState } from "react"
import NavBarLink from "./NavBarLink"
import PrintsSearchBar from "../routes/prints/PrintsSearchBar"
import Popover from "../ui/Popover"

function NavBarLinks() {
  return (
    <>
      <NavBarLink to="/" icon={HouseIcon} label="Home" />
      <NavBarLink to="/prints" icon={PrinterIcon} label="Prints" />
      <NavBarLink to="/settings" icon={GearIcon} label="Settings" />
    </>
  )
}

export default function NavBar() {
  // Routes
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const search = useRouterState({
    select: (state) => state.location.search.search,
  })

  const isPrintsPage = pathname.startsWith("/prints")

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
    <nav className="fixed z-100 w-full flex items-center justify-center p-4 transition-all duration-200">
      <div
        className={`${
          isScrolled
            ? "bg-surface text-foreground shadow-foreground/10 shadow-sm py-4 md:py-6 md:px-8"
            : "bg-transparent text-surface py-4"
        } w-full rounded-md flex items-center justify-between gap-4 md:gap-6 px-4 transition-all duration-200`}
      >
        {/* Mobile menu button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen)
          }}
          className={`md:hidden self-stretch bg-primary hover:bg-primary/50 text-foreground rounded-md p-2 transition-all duration-200 cursor-pointer`}
        >
          <HeartIcon weight="duotone" className="text-2xl" />
        </button>

        {/* Home link */}
        <Popover
          trigger={
            <button
              onClick={(e) => e.preventDefault()}
              className={`w-fit ${
                isPrintsPage ? "hidden md:flex" : "hidden sm:flex"
              } gap-3.5 hover:text-primary transition-all duration-200 cursor-pointer`}
            >
              <HeartIcon weight="duotone" className="text-3xl mb-px" />
              <p className="text-2xl font-black">Blauens Prints</p>
            </button>
          }
        >
          <div
            className={`${isScrolled ? "mt-7" : "mt-4"} min-w-64 bg-surface text-foreground rounded-md shadow-sm shadow-foreground/10 p-6 flex flex-col gap-4`}
          >
            <p className="text-md font-semibold opacity-75">
              Navigate to other pages
            </p>
            <div className="flex flex-col gap-2">
              <NavBarLinks />
            </div>
          </div>
        </Popover>

        {/* Search bar */}
        {isPrintsPage && (
          <div className="md:basis-[60%]">
            <PrintsSearchBar
              initialValue={search ?? ""}
              invertColors={!isScrolled}
            />
          </div>
        )}

        {/* Mobile menu */}
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-100 bg-foreground/10 backdrop-blur-sm"
            />

            {/* Mobile side drawer */}
            <div className="md:hidden fixed left-0 top-0 z-101 h-full w-3/4 sm:w-1/2 bg-surface flex flex-col items-center justify-center gap-12 shadow-xl">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-10 left-8 bg-foreground hover:bg-foreground/50 p-2 rounded-md transition-all duration-200 cursor-pointer"
              >
                <XIcon weight="bold" className="text-surface text-2xl" />
              </button>

              <NavBarLinks />
            </div>
          </>
        )}
      </div>
    </nav>
  )
}
