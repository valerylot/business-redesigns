import { contactData } from "@/lib/restaurantData";
import { Card, CardContent } from "./ui/card"
import { ContactPageInfo } from "@/types/taqueria";
import Image from "next/image";
import Link from "next/link";

interface ContactCardProps {
    label: string;
    title: string;
    description: string;
    linkDesc?: string;
    href?: string;
    image: string;
}


const ContactCard = ({ label, title, description, linkDesc, href, image }: ContactCardProps) => {
    return (
        <div className="">
            <Card className="border-black border-b-3 border-r-3 h-full">
                <CardContent className="space-y-3">
                    <Image
                        src={image}
                        alt={`image of ${label} logo`}
                        height={40}
                        width={40}
                    />
                    <p className="text-muted-cream font-sans font-bold">{label.toUpperCase()}</p>
                    <p className="font-bold font-display text-3xl">{title.toUpperCase()}</p>
                    <p className="text-muted-cream">{description}</p>
                    {href && linkDesc && (
                        <Link href={href} className="underline text-chile hover:text-chile-deep font-bold">{linkDesc}</Link>
                    )}
                </CardContent>
            </Card>

        </div>
    )
}

export default ContactCard