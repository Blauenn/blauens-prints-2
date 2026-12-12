import { ArrowUpIcon } from "@phosphor-icons/react"

export default function ScrollToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="flex items-center justify-center rounded-full p-6 bg-primary text-white hover:opacity-80 shadow-lg transition-all duration-200 cursor-pointer"
    >
      <ArrowUpIcon weight="bold" className="text-3xl" />
    </button>
  )
}
