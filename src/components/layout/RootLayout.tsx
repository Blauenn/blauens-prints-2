import { Outlet } from "@tanstack/react-router"
import NavBar from "../navigation/NavBar"

export default function RootLayout() {
  return (
    <div className="text-surface">
      <NavBar />

      <main className="pt-32 px-8 pb-8 xl:px-40 2xl:px-56">
        <Outlet />
      </main>
    </div>
  )
}
