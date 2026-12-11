import { Outlet } from "@tanstack/react-router"
import NavBar from "../navigation/NavBar"

export default function RootLayout() {
  return (
    <div className="text-surface">
      <NavBar />

      <main className="p-8 2xl:py-8 2xl:px-56">
        <Outlet />
      </main>
    </div>
  )
}
