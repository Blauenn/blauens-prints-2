import { create } from "zustand"
import { persist } from "zustand/middleware"

type PrintsState = {
  showDelivered: boolean
  dimDelivered: boolean
  imageOnly: boolean

  setShowDelivered: (value: boolean) => void
  setDimDelivered: (value: boolean) => void
  setImageOnly: (value: boolean) => void
}

export const usePrintsStore = create<PrintsState>()(
  persist(
    (set) => ({
      showDelivered: true,
      dimDelivered: false,
      imageOnly: false,

      setShowDelivered: (value) => set({ showDelivered: value }),
      setDimDelivered: (value) => set({ dimDelivered: value }),
      setImageOnly: (value) => set({ imageOnly: value }),
    }),
    { name: "prints-view-settings" },
  ),
)
