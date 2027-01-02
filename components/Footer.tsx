import Image from "next/image"
import { Button } from "./ui/button"
import { restaurantData, navData } from "@/lib/restaurantData"
import Link from "next/link"


const Footer = () => {
  return (
    <footer className="bg-ink w-full border-t-2 border-verde">

      <div className="mx-auto w-full max-w-7xl px-6 py-10 md:flex md:gap-50">
        <div className="flex flex-col gap-4">
          <Image
            src="/container.png"
            alt="Jaliciense Taqueria Logo"
            width={200}
            height={100}
            className="w-60 mx-auto md:w-70"
          ></Image>
          <div className="">
            <p className="text-sol font-script text-2xl text-center md:text-3xl">Tacos • Tradition • Comunidad</p>
          </div>
        </div>

        <div className="flex flex-col text-center gap-6 mt-5 md:flex-row md:gap-40">
          <div className="md:text-left md:space-y-3">
            <p className="text-sol font-bold text-sm">HOURS</p>
            <p className="text-white">{restaurantData.days}</p>
            <p className="text-white">{restaurantData.hours}</p>
          </div>
          <div className="md:text-left md:space-y-3">
            <p className="text-sol font-bold text-sm">CONTACT US</p>
            <p className="text-white">{restaurantData.phone}</p>
            <p className="text-white">{restaurantData.address} <span><br className="hidden md:block"/>Lockeford, CA 95237</span></p>
            <Link href="/contact"><p className="text-sol underline">Get Directions</p></Link>
          </div>
          <div className="flex justify-evenly md:flex-col md:text-left mr-12">
            <p className="text-sol font-bold hidden md:block">PAGES</p>
            <Link href="/"><p className="text-white font-bold hidden md:block hover:underline">Home</p></Link>
            <Link href="/menu"><p className="text-white font-bold hidden md:block hover:underline">Menu</p></Link>
            <Link href="/contact"><p className="text-white font-bold hidden md:block hover:underline">Contact</p></Link>
            <Link href="/"><p className="text-white font-bold md:hidden hover:underline">HOME</p></Link>
            <Link href="/menu"><p className="text-white font-bold md:hidden hover:underline">MENU</p></Link>
            <Link href="/contact"><p className="text-white font-bold md:hidden hover:underline">CONTACT</p></Link>
          </div>
        </div>
      </div>

        <div className="border-line border-t pt-4 mx-10">
          <p className="text-cream text-sm text-center md:text-left mb-5">© 2026 Jaliciense Taqueria • Lockeford, CA</p>
        </div>
    </footer>
  )
}

export default Footer