import Image from "next/image"
import { Button } from "./ui/button"
import { restaurantData, navData } from "@/lib/restaurantData"


const Footer = () => {
  return (
    <footer className="flex bg-ink h-100 w-full border-2 border-t-verde border-ink">
     
     <div className="m-20 mt-40 grid grid-cols-1">
      <Image
       src="/container.png"
        alt="Jaliciense Taqueria Logo"
        width={200}
        height={100}
        className="w-40 md:w-50"
      
      
      
      ></Image>
       <div className="grid grid-cols-3">
      <p className="text-sol">Tacos</p>
      <p className="text-sol">Tradition</p>
      <p className="text-sol">Comunidad</p>
     </div>   
       
   </div>
   <div className="grid grid-cols-3 m-50">
    <div>
    <p className="text-sol ml-20">HOURS</p>
    <p className="text-white ml-20">{restaurantData.days}</p>
    <p className="text-white ml-20">{restaurantData.hours}</p>
    </div>
    <div>
       <p className="text-sol ml-40">CONTACT US</p>
       <p className="text-white ml-40">{restaurantData.phone}</p>
       <p className="text-white ml-40">{restaurantData.address}</p>
       <p className="text-white ml-40">Lockeford, CA 95237</p>
       <p className="text-white ml-40 underline">Get Directions</p>
       </div>
       <div>
       <p className="text-sol ml-120">PAGES</p>
       <p className="text-white ml-120">Home</p>
       <p className="text-white ml-120">Menu</p>
       <p className="text-white ml-120">Contact</p>
       </div>
       </div>
    </footer>
  )
}

export default Footer