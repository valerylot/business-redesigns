import { MenuCategory } from "@/types/taqueria"
import MenuItemCard from "./MenuItemCard";

interface MenuSectionProps {
    category: MenuCategory;
}

const MenuSection = ({ category }: MenuSectionProps) => {
    return (
        <section id={category.name.toLowerCase()} className={`scroll-mt-40 ${category.name.toLowerCase() === "food" ? "bg-cream" : "bg-sand"}`}>
            <div className="mx-auto max-w-auto px-5 py-10">

                <div className="md:flex items-baseline justify-between">

                    <div className="flex items-baseline gap-3">
                        <h2 className="font-display text-5xl md:text-7xl">{category.name.toUpperCase()}</h2>
                        <p className="font-script text-chile text-4xl md:text-6xl">{category.name.toLowerCase() === "food" ? "la comida" : "pick your meat"}</p>
                    </div>
                    <p className="text-muted-cream text-sm mt-2">{category.name.toLowerCase() === "carne" && (
                        <>
                            Any carne in any dish. <span className="md:text-chile md:font-bold">+$1</span> is a sample upcharge.
                        </>
                    )}</p>
                </div>

                <div className={`grid gap-4 my-4 ${
                    category.name.toLowerCase() === "carne" ? "grid grid-cols-2 md:grid-cols-3" : "grid grid-cols-1 md:grid-cols-2"
                }`}>
                    {category.items.map((item) => (
                        <MenuItemCard
                            key={item.id}
                            item={item}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MenuSection