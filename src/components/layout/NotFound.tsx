import { Link } from "@tanstack/react-router"

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center text-surface">
      <h1 className="text-8xl font-black">404</h1>
      <h2 className="text-2xl font-semibold">Page not found</h2>
      <p className="mb-2 opacity-80">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="bg-primary hover:bg-primary/50 text-foreground rounded-md px-4 py-2 transition-all duration-200 cursor-pointer"
      >
        Back to home
      </Link>
    </div>
  )
}
