import { Outlet, useRouterState } from "@tanstack/react-router"
import NavBar from "../navigation/NavBar"

export default function RootLayout() {
  // Routes
  const pathname = useRouterState({
    select: (state) =>
      state.resolvedLocation?.pathname ?? state.location.pathname,
  })

  const isHomePage = pathname === "/"

  return (
    <div className="text-surface">
      <NavBar />

      <main
        className={`${
          isHomePage ? "h-dvh overflow-hidden px-2" : "px-8 xl:px-40"
        } pt-28 pb-8 2xl:px-56`}
      >
        <Outlet />

        {/* Bottom fade for the home page only */}
        {isHomePage && (
          <div className="pointer-events-none fixed bottom-0 left-0 z-50 h-64 w-full bg-linear-to-t bg- from-surface/80 to-transparent transition-all duration-200 animate-[fadeIn_1s_ease-in_forwards]" />
        )}
      </main>
    </div>
  )
}
