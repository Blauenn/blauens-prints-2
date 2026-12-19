import { Link, useRouterState } from "@tanstack/react-router"
import { ImagesIcon, ListIcon } from "@phosphor-icons/react"
import { useEffect, useState } from "react"
import PrintsSearchBar from "../routes/prints/PrintsSearchBar"
import NavBarMobileDrawer from "./NavBarMobileDrawer"
import ReturnButton from "../ui/ReturnButton"

export default function NavBar() {
  // Routes
  const pathname = useRouterState({
    select: (state) =>
      state.resolvedLocation?.pathname ?? state.location.pathname,
  })
  const search = useRouterState({
    select: (state) => state.location.search.search,
  })

  const isPrintsPage = pathname.startsWith("/prints")

  // Mobile menu
  const [isOpen, setIsOpen] = useState(false)

  // Closing the dialog when the page is changed
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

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
        } w-full rounded-md flex items-center justify-between gap-12 lg:gap-16 px-4 transition-all duration-200`}
      >
        {/* Home link */}
        <div
          className={`items-center gap-3 ${
            isPrintsPage ? "hidden md:flex" : "flex"
          }`}
        >
          <div className="hidden md:block">
            <ReturnButton arrowOnly />
          </div>

          <Link
            to="/"
            className={`w-fit ${isPrintsPage ? "hidden md:block" : ""} hover:text-primary transition-all duration-200 cursor-pointer`}
          >
            <p className="text-2xl font-black">Blauens Prints</p>
          </Link>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-2">
          {/* Prints */}
          {!isPrintsPage && (
            <Link
              to="/prints"
              className="bg-primary hover:bg-primary/75 text-foreground rounded-md flex items-center justify-center gap-4 p-3 md:px-4 md:py-2.5"
            >
              <ImagesIcon weight="duotone" className="text-2xl" />
              <p>Prints</p>
            </Link>
          )}
        </div>

        {/* Search bar */}
        {isPrintsPage && (
          <div className="w-0 flex-1 min-w-0 md:basis-[60%]">
            <PrintsSearchBar
              initialValue={search ?? ""}
              invertColors={!isScrolled}
            />
          </div>
        )}

        {/* Mobile menu button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen)
          }}
          className="md:hidden self-stretch bg-primary hover:bg-primary/50 text-foreground rounded-md p-2 transition-all duration-200 cursor-pointer"
        >
          <ListIcon weight="bold" className="text-2xl" />
        </button>

        {/* Mobile menu */}
        {isOpen && <NavBarMobileDrawer setIsOpen={setIsOpen} />}
      </div>
    </nav>
  )
}
