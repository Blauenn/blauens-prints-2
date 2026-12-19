import { usePrintsSearch } from "#/stores/usePrintsSearch"
import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { useNavigate } from "@tanstack/react-router"

export default function HomeSearchBar() {
  // Navigation
  const navigate = useNavigate()

  const searchQuery = usePrintsSearch((state) => state.searchQuery)
  const setSearchQuery = usePrintsSearch((state) => state.setSearchQuery)

  function handleSearch() {
    const query = searchQuery.trim()

    if (!query) return

    setSearchQuery(query)

    navigate({
      to: "/prints",
      search: {
        search: query || undefined,
      },
    })
  }

  return (
    <div className="flex items-center gap-4 min-w-0">
      <div className="flex items-center gap-3 min-w-0 flex-1 bg-foreground text-surface border border-surface/25 rounded-md px-4 py-2">
        <MagnifyingGlassIcon
          weight="bold"
          className="max-[388px]:hidden w-6 text-xl mr-2 opacity-75"
        />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch()
          }}
          placeholder="Search for prints..."
          className="w-full text-md outline-none"
        />
      </div>

      <button
        onClick={handleSearch}
        disabled={!searchQuery.trim()}
        className="self-stretch bg-surface hover:bg-surface/75 text-foreground rounded-md flex items-center gap-3 px-4 py-2 transition-all duration-200 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
      >
        <MagnifyingGlassIcon weight="bold" className="text-xl" />
        <p className="hidden md:block text-md font-semibold">Search</p>
      </button>
    </div>
  )
}
