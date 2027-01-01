import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { restaurantData } from "../lib/restaurantData";
import MenuItemCard from "@/components/MenuItemCard";

export default function Home() {
  return (
    <main className="bg-cream">
      <div className="bg-">
      <Image
        src="/Sunny Jalicience Taqueria Corner.png"
        alt="Jaliciense store front"
        width={100}
        height={100}
        className="w-full"
      >
      
      </Image>
      <div className="grid grid-cols-6 bg-sol border-b-2 border-b-ink font-extrabold text-2xl">
        <p>FRESH HOT TAMALES</p>
        <p>TACOS</p>
        <p>TRADICION</p>
        <p>COMUNIDAD</p>
        <p>AL PASTOR</p>
        <p>TORTAS</p>
      </div>
      <Image
       src="/Icon.png"
       alt="sun rays"
       width={100}
       height={100}
      
       className="w-full"
      
      >

      </Image>
      </div>
      <h2 className="text-chile font-extrabold text-6xl text-center mt-10">OUR FAVORITES</h2>
      <p className="text-center">lo que mas piden</p>
       
      <div className="bg-ink mt-500 p-10">
        <div>
          <div className="grid grid-cols-4">
            <p className="text-sol ml-10">Hours</p>
            <p className="text-sol ml-70">Address</p>
            <p className="text-sol ml-120">Phone</p>
            <Button className={"bg-chile w-40 ml-70 border rounded-full"}>Get Directions</Button>
            </div>
          <div className="grid grid-cols-3">
            <p className="text-white font-bold text-4xl">Open Daily</p>
            <p className="text-white font-bold text-4xl">{restaurantData.address}</p>
            <p className="text-white font-bold text-4xl">{restaurantData.phone}</p>
          </div>
          <div className="grid grid-cols-3">
            <p className="text-white">{restaurantData.hours}</p>
            <p className="text-white">Lockeford,CA 95237</p>
            <p className="text-white">Call ahead for a dozen tamales</p>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </main>
  );
}
