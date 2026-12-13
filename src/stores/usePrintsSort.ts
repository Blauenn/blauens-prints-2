import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

type PrintsSortState = {
  descending: boolean
  setDescending: (value: boolean) => void

  dateTaken: boolean
  setDateTaken: (value: boolean) => void
}

export const usePrintsSort = create<PrintsSortState>()(
  persist(
    (set) => ({
      descending: true,
      setDescending: (value) => set({ descending: value }),

      dateTaken: false,
      setDateTaken: (value) => set({ dateTaken: value }),
    }),
    {
      name: "prints-sort-settings",
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
