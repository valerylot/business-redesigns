import { MenuItem } from "@/types/taqueria";
import Image from "next/image";
import { Badge } from "./ui/badge";


interface MenuItemCardProps {
    item: MenuItem;
}


const MenuItemCard = ({ item }: MenuItemCardProps) => {
    return (
        <div className="flex w-full gap-4 rounded-xl border-line border  bg-white p-4">

            {item.image && (
                <section className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                    <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(min-width: 768px) 400px, 200px"    
                        className="object-cover border border-black rounded-lg"
                    />
                </section>
            )}
            <div className="flex-1 min-w-0">

                <div className={`flex justify-between ${item.extraCharge ? "items-center" : "items-baseline"}`}>
                    <h3 className="font-display text-xl">{item.name.toUpperCase()}</h3>

                    {item.extraCharge && (
                        <Badge className="ml-auto bg-chile rounded-sm font-sans font-bold p-2">+$1</Badge>
                    )}

                    {item.price !== undefined && (
                        <span className="grow border-b-2 border-dotted border-muted-ink"></span>)}
                    <p className="text-chile text-xl font-bold font-sans">
                        {item.price !== undefined && (
                            <>
                                ${item.price.toFixed(2)}
                                {item.priceUnit && (<span className="text-muted-cream text-sm"> {item.priceUnit}</span>)}
                            </>
                        )}</p>
                </div>

                <p className="text-muted-cream text-sm">{item.description}</p>
                {item.favorite && (
                    <Badge className="bg-chile rounded-sm font-sans font-semibold p-2">FAVORITE</Badge>
                )}


            </div>
        </div>
    )
}

export default MenuItemCard