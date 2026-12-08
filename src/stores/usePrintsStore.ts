import { create } from "zustand"
import { persist } from "zustand/middleware"

type PrintsState = {
  showDelivered: boolean
  dimDelivered: boolean
  setShowDelivered: (value: boolean) => void
  setDimDelivered: (value: boolean) => void
}

export const usePrintsStore = create<PrintsState>()(
  persist(
    (set) => ({
      showDelivered: true,
      dimDelivered: false,

      setShowDelivered: (value) => set({ showDelivered: value }),
      setDimDelivered: (value) => set({ dimDelivered: value }),
    }),
    { name: "prints-filters" },
  ),
)
