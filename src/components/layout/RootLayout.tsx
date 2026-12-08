import { Outlet } from '@tanstack/react-router'

export default function RootLayout() {
  return (
    <div className="p-8">
      <main>
        <Outlet />
      </main>
    </div>
  )
}
