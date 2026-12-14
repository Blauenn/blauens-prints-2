import { create } from "zustand"

type PrintsSearchState = {
  searchQuery: string
  setSearchQuery: (value: string) => void

  isInitialized: boolean
  setIsInitialized: (value: boolean) => void

  submittedQuery: string
  submitSearch: () => void
}

export const usePrintsSearch = create<PrintsSearchState>()((set) => ({
  searchQuery: "",
  setSearchQuery: (value) => set({ searchQuery: value }),

  isInitialized: false,
  setIsInitialized: (value) => set({ isInitialized: value }),

  submittedQuery: "",
  submitSearch: () => set((state) => ({ submittedQuery: state.searchQuery })),
}))
