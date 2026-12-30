"use client";

import Link from "next/link"
import { Button } from "./ui/button"
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const MenuTabs = () => {

    const [activeTab, setActiveTab] = useState("food");
    const pathname = usePathname();

    useEffect(() => {
        setActiveTab("food")
    }, [pathname])

    


    return (
        <nav className="sticky top-16 md:top-21 z-40 bg-cream py-3 border-b border-line border-t-2 border-t-black">
            <div className="flex justify-left">
                <Link href="#food"><Button onClick={() => setActiveTab("food")} variant="outline" className={`bg-white rounded-4xl border-black border-2 font-sans font-semibold p-4 mx-2 text-sm ${activeTab === "food" ? "bg-black text-white" : "bg-white text-black"}`}>FOOD</Button></Link>
                <Link href="#carne"><Button onClick={() => setActiveTab("carne")} variant="outline" className={`bg-white rounded-4xl border-black border-2 font-sans font-semibold p-4 mx-2 text-sm ${activeTab === "carne" ? "bg-black text-white" : "bg-white text-black"}`}>CARNE</Button></Link>
                <Link href="#drinks"><Button onClick={() => setActiveTab("drinks")} variant="outline" className={`bg-white rounded-4xl border-black border-2 font-sans font-semibold p-4 mx-2 text-sm ${activeTab === "drinks" ? "bg-black text-white" : "bg-white text-black"}`}>DRINKS</Button></Link>
            </div>
        </nav>
    )
}

export default MenuTabs