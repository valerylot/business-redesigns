import { goodToKnowData } from "@/lib/restaurantData";



const ContactBottomSection = () => {
    return (
        <div className="bg-sand py-5">
            <div>
                <div className="flex items-center gap-4 my-8 px-8">
                    <span className="flex-1 border-t-2 border-chile"></span>

                    <h2 className="font-display text-2xl md:text-5xl whitespace-nowrap text-chile">
                        GOOD TO KNOW
                    </h2>
                    <span className="flex-1 border-t-2 border-chile"></span>
                </div>

                <div className="md:flex md:justify-evenly pb-10">
                    {goodToKnowData.map((item) => (
                        <div key={item.id} className="flex gap-4 px-5 py-3 md:mx-10">
                            <p className="font-display text-chile text-3xl md:text-4xl">0{item.id}</p>
                            <div className="">
                                <p className="font-display font-semibold text-2xl md:text-3xl">{item.title.toUpperCase()}</p>
                                <p className="hidden md:block text-lg text-muted-cream">{item.altDesc}</p>
                                <p className="text-muted-cream text-md md:hidden">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default ContactBottomSection