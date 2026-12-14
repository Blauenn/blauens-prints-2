import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

type PrintsSortState = {
  descending: boolean
  setDescending: (value: boolean) => void

  dateTaken: boolean
  setDateTaken: (value: boolean) => void

  person: boolean
  setPerson: (value: boolean) => void
}

export const usePrintsSort = create<PrintsSortState>()(
  persist(
    (set) => ({
      descending: true,
      setDescending: (value) => set({ descending: value }),

      // Only 1 of sort condition can be selected at 1 time.

      dateTaken: true,
      setDateTaken: (value) =>
        set({
          dateTaken: value,
          ...(value && { person: false }),
        }),

      person: false,
      setPerson: (value) =>
        set({
          person: value,
          ...(value && { dateTaken: false }),
        }),
    }),
    {
      name: "prints-sort-settings",
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
