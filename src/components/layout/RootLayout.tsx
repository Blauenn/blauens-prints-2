import { Outlet, useRouterState } from "@tanstack/react-router"
import NavBar from "../navigation/NavBar"

export default function RootLayout() {
  // Routes
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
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
      </main>
    </div>
  )
}
