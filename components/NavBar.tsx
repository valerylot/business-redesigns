import { navData, restaurantData } from "@/lib/restaurantData";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetClose, SheetTrigger } from "./ui/sheet";
import { Menu } from "lucide-react";

const NavBar = () => {
    return (

        <nav className="sticky top-0 z-50 w-full bg-ink">
            <div className="flex items-center justify-between px-4 md:px-20">

                {/* Logo */}
                <Link href="/">
                    <Image
                        src="/Container(1).png"
                        alt="Jaliciense Taqueria Logo"
                        width={200}
                        height={100}
                        className="w-40 md:w-50"
                    />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex gap-8 lg:gap-10">
                    {navData.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-white font-geist-sans hover:underline hover:text-sol font-bold"
                        >
                            {link.name.toUpperCase()}
                        </Link>
                    ))}
                </div>

                {/* Desktop Contact Info */}
                <div className="hidden lg:flex gap-8 items-center text-white">
                    <Image
                        src="/Location-Icon.png"
                        alt="image of location logo icon"
                        width={20}
                        height={20}
                        className="-m-7"
                    />
                    <p className="text-muted-ink font-sans">{restaurantData.address}, {restaurantData.city}</p>
                    <Button className="bg-chile hover:bg-chile-deep text-white rounded-2xl p-4">
                        <Image
                            src="/Phone-Icon.png"
                            alt="image of phone logo icon"
                            width={20}
                            height={20}
                        />
                        Call {restaurantData.phone}
                    </Button>

                </div>

                {/* Mobile Hamburger Menu */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger
                            render={
                                <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                                    <Menu className="text-white" />
                                </Button>
                            }
                        >
                        </SheetTrigger>

                        <SheetContent side="right" className="bg-ink text-white">
                            <div className="flex flex-col gap-6 mt-10">
                                {navData.map((link) => (
                                    <SheetClose key={link.href}>
                                        <Link href={link.href} className="font-geist-sans font-bold text-xl">
                                            {link.name.toUpperCase()}
                                        </Link>
                                    </SheetClose>
                                ))}
                            </div>

                        </SheetContent>
                    </Sheet>
                </div>

            </div>
        </nav>

    )
}

export default NavBar