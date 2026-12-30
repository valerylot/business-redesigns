import { restaurantData } from "@/lib/restaurantData"
import Image from "next/image"

const MenuHero = () => {
    return (
        <div className="mx-auto max-w-auto text-center py-8 md:flex items-center justify-between md:mx-20">
            <div className="md:w-80 md:text-left">
                <h1 className="font-display text-chile text-8xl md:text-[150px] leading-none">MENU</h1>
                <h2 className="font-script text-4xl md:text-[50px] leading-none">hecho a mano, right here</h2>
                <p className="md:hidden text-sm text-muted-cream">Sample prices. Walk up to the window or call {restaurantData.phone}</p>
                <p className="hidden md:block text-sm text-muted-cream">Sample prices shown. No online ordering: walk up to the window or call {restaurantData.phone}</p>
            </div>

            <div className="hidden md:flex gap-4">
                <Image
                    src="/05-horchata.jpg"
                    alt="image of horchata"
                    width={180}
                    height={240}
                    className="border border-black border-b-4 border-r-4 rounded-lg h-55"
                />
                <Image
                    src="/04-tacos.jpg"
                    alt="image of tacos"
                    width={180}
                    height={240}
                    className="border border-black border-b-4 border-r-4 rounded-lg h-55"
                />
                <Image
                    src="/06-al-pastor.jpg"
                    alt="image of al pastor"
                    width={180}
                    height={240}
                    className="border border-black border-b-4 border-r-4 rounded-lg h-55"
                />
            </div>
        </div>
    )
}

export default MenuHero