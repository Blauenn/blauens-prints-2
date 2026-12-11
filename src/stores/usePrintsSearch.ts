import { create } from "zustand"

type PrintsSearchState = {
  searchQuery: string
  setSearchQuery: (value: string) => void
}

export const usePrintsSearch = create<PrintsSearchState>()((set) => ({
  searchQuery: "",
  setSearchQuery: (value) => set({ searchQuery: value }),
}))
