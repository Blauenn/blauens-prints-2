import { create } from "zustand"

type PrintsSearchState = {
  searchQuery: string
  isInitialized: boolean

  setSearchQuery: (value: string) => void
  setIsInitialized: (value: boolean) => void
}

export const usePrintsSearch = create<PrintsSearchState>()((set) => ({
  searchQuery: "",
  isInitialized: false,

  setSearchQuery: (value) => set({ searchQuery: value }),
  setIsInitialized: (value) => set({ isInitialized: value }),
}))
