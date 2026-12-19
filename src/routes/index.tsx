import HomeSearchBar from "#/components/routes/home/HomeSearchBar"
import RecentlyAdded from "#/components/routes/home/RecentlyAdded"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({ component: Home })

function Home() {
  return (
    <div className="mt-4">
      <div className="px-4 md:px-0">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black mb-4">Blauens Prints</h1>
          <p className="opacity-50">
            Browse Wiwi's collection of images and prints!
          </p>
        </div>

        <div className="w-full flex justify-center mb-12 md:mb-16">
          <div className="w-xl">
            <HomeSearchBar />
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center mb-4">
        <RecentlyAdded />
      </div>
    </div>
  )
}
