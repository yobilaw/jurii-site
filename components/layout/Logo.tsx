import Image from "next/image"
import type { FC } from "react"
import LogoPrimarySvg from "@/public/logos/juriilogo.svg"
import LogoDarkSvg from "@/public/logos/juriilogo_dark.svg"
import LogoSvg from "@/public/logos/juriilogo_dark.svg"
import LogoWhiteSvg from "@/public/logos/juriilogo_light.svg"

type LogoVariant = "dark" | "light" | "primary" | "secondary"

const getLogoVariant = (variant: LogoVariant) => {
  let logoSrc = LogoDarkSvg
  switch (variant) {
    case "dark":
      LogoDarkSvg
      break
    case "light":
      logoSrc = LogoWhiteSvg
      break
    case "primary":
      logoSrc = LogoPrimarySvg
      break
    case "secondary":
      logoSrc = LogoWhiteSvg
      break
  }

  return logoSrc
}

interface props {
  variant?: LogoVariant
}

export const Logo = () => {
  return (
    <h2 className="pt-6 text-center text-5xl font-yobii">
      jurii
      {/* <span className="text-primary">: Identity</span> */}
    </h2>
  )
}

export const LogoMenu: FC<props> = ({ variant }) => {
  return (
    <Image
      src={getLogoVariant(variant || "dark")}
      alt="Picture of the author"
      className="h-9 w-auto"
      // width={500} automatically provided
      // height={500} automatically provided
      // blurDataURL="data:..." automatically provided
      // placeholder="blur" // Optional blur-up while loading
    />
  )
}

export const LogoHome = () => {
  return (
    <>
      <Image
        src={LogoSvg}
        alt="Picture of the author"
        className="mx-auto h-32 w-auto"
        // width={500} automatically provided
        // height={500} automatically provided
        // blurDataURL="data:..." automatically provided
        // placeholder="blur" // Optional blur-up while loading
      />
      <h2 className="pt-6 text-center text-5xl font-yobii">
        jurii
        {/* <span className="text-primary">Identity</span> */}
      </h2>
    </>
  )
}

export const LogoFooter: FC<props> = ({ variant }) => {
  return (
    <div className="flex justify-end items-center">
      <div className="h-10 pr-1">
        <Image
          src={getLogoVariant(variant || "dark")}
          alt="Picture of the author"
          className="h-10 w-auto"
          // width={500} automatically provided
          // height={500} automatically provided
          // blurDataURL="data:..." automatically provided
          // placeholder="blur" // Optional blur-up while loading
        />
      </div>
    </div>
  )
}
