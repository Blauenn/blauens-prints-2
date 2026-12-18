import { HouseIcon, PrinterIcon } from "@phosphor-icons/react"
import NavBarLink from "./NavBarLink"

export default function NavBarLinks() {
  return (
    <>
      <NavBarLink to="/" icon={HouseIcon} label="Home" />
      <NavBarLink to="/prints" icon={PrinterIcon} label="Prints" />
    </>
  )
}
