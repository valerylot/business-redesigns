import { DrinkMenu } from "@/types/taqueria"
import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";


interface DrinkSectionProps {
    drink: DrinkMenu;
}

const DrinkSection = ({ drink }: DrinkSectionProps) => {
    return (
        <section id="drinks" className="scroll-mt-40 mt-2 bg-cream">
            <div className="mx-auto max-w-auto px-5 py-10">

                <div className="flex items-baseline gap-3">
                    <h2 className="font-display text-5xl md:text-7xl">{drink.name}</h2>
                    <p className="font-script text-4xl md:text-6xl text-chile">bien frias</p>
                </div>

                <div className="md:flex justify-between">

                    <div className="w-full md:w-[55%]">
                        {drink.categories.map((category) => (
                            <div key={category.name} className="my-5">
                                <h3 className="font-sans text-muted-cream font-semibold">{category.name.toUpperCase()}</h3>
                                <div>
                                    {category.items.map((item) => (
                                        <div key={item.name} className="border-b border-dotted border-b-line flex py-5 items-center gap-3">
                                            <h4 className="font-bold md:text-lg">{item.name}</h4>
                                            <span className="grow border-t-2 border-dotted border-muted-ink"></span>

                                            <div className="flex gap-3 whitespace-nowrap">
                                                {item.sizes?.map((size, index) => (
                                                    <p key={size.size} className="font-bold text-chile md:text-lg">
                                                        ${category.name === "Sodas" ? size.price.toFixed(2) : size.price} {size.size}
                                                        {index < item.sizes!.length - 1 && (<span className="ml-2">•</span>)}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        ))}
                    </div>

                    <div className="mb-10">
                        <Image
                            src="/05-horchata.jpg"
                            alt="image of horchata"
                            height={558}
                            width={560}
                            className="border border-black border-b-4 border-r-4 rounded-lg md:h-130"
                        />
                    </div>
                </div>

                <p className="text-muted-cream font-bold my-5 md:text-lg">FROM THE WINDOW</p>
                <div className="flex gap-3 overflow-x-auto md:overflow-visible md:justify-center md:gap-4">
                    <div className="relative aspect-square h-50 w-50 shrink-0 md:h-100 md:w-100">
                        <Image
                            src="/05-horchata.jpg"
                            alt="image of horchata"
                            fill
                            sizes="(min-width: 768px) 400px, 200px"    
                            className="border border-black md:border-b-4 border-r-4 rounded-lg object-cover"
                        />
                    </div>
                    <div className="relative aspect-square h-50 w-50 shrink-0 md:h-100 md:w-100">
                        <Image
                            src="/04-tacos.jpg"
                            alt="image of tacos"
                            fill
                            sizes="(min-width: 768px) 400px, 200px"   
                            className="border border-black md:border-b-4 border-r-4 rounded-lg object-cover"
                        />
                    </div>
                    <div className="relative aspect-square h-50 w-50 shrink-0 md:h-100 md:w-100">
                        <Image
                            src="/06-al-pastor.jpg"
                            alt="image of al pastor"
                            fill
                            sizes="(min-width: 768px) 400px, 200px"
                            className="border border-black md:border-b-4 border-r-4 rounded-lg object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-ink text-center pt-10 pb-15 flex flex-col items-center gap-3 md:flex-row md:justify-center md:gap-15">
                <div className="flex flex-col md:flex-row md:gap-5">
                    <p className="font-display text-white text-5xl md:text-7xl">HUNGRY? IT'S</p>
                    <p className="font-script text-sol text-6xl md:text-7xl">Right Here</p>
                </div>

                <div className="flex flex-col gap-3 md:flex-row md:gap-5">
                    <Link href="tel:+12099040053">
                    <Button className="bg-chile hover:bg-chile-deep rounded-4xl w-70 p-5 border-black shadow-[4px_4px_0px_0px_var(--color-sol)]">
                      <Image
                            src="/Phone-Icon.png"
                            alt="image of phone logo icon"
                            width={20}
                            height={20}
                        />                        
                        Call (209)904-0053
                    </Button>
                    </Link>
                    <Link href="https://www.google.com/maps/place/13429+CA-88,+Lockeford,+CA+95237/@38.163036,-121.150958,17z/data=!3m1!4b1!4m6!3m5!1s0x809a9ded81d832a3:0xebf790863872564a!8m2!3d38.163036!4d-121.150958!16s%2Fg%2F11xd16kdds?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D">
                    <Button className="hover:bg-muted-cream border-2 border-white rounded-4xl w-70 p-5 ">Get Directions</Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default DrinkSection