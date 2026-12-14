import { create } from "zustand"
import { persist } from "zustand/middleware"

type PrintsState = {
  showDelivered: boolean
  setShowDelivered: (value: boolean) => void

  dimDelivered: boolean
  setDimDelivered: (value: boolean) => void

  imageOnly: boolean
  setImageOnly: (value: boolean) => void
}

export const usePrintsView = create<PrintsState>()(
  persist(
    (set) => ({
      showDelivered: true,
      setShowDelivered: (value) => set({ showDelivered: value }),

      dimDelivered: false,
      setDimDelivered: (value) => set({ dimDelivered: value }),

      imageOnly: false,
      setImageOnly: (value) => set({ imageOnly: value }),
    }),
    { name: "prints-view-settings" },
  ),
)
